/**
 * Lab 11 — contract test: the running NestJS controllers must answer exactly as
 * docs/api/openapi.yaml (the API-first single source of truth) describes.
 * A difference between the documented and the real response is a documentation defect.
 *
 * Real controllers, services, mappers, global prefix and URI versioning; only the
 * data sources are stubbed (PostgreSQL repository, NBU HTTP API, Prisma for db-health).
 */
import {
  PriceListExportService,
  PriceListService,
  ProductService,
} from '@catalog/application/services';
import { CategoryService } from '@catalog/application/services/category.service';
import { PRODUCT_REPOSITORY } from '@catalog/domain/contracts';
import { Product } from '@catalog/domain/entities/product.entity';
import { ProductController } from '@catalog/infrastructure/api/product.controller';
import { HealthService } from '@core/application/services';
import { Logger, VersioningType } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  FastifyAdapter,
  type NestFastifyApplication,
} from '@nestjs/platform-fastify';
import { Test } from '@nestjs/testing';
import Ajv from 'ajv';
import addFormats from 'ajv-formats';
import { afterAll, beforeAll, describe, expect, it, spyOn } from 'bun:test';
import { load } from 'js-yaml';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { ExchangeRateClient } from '@/infrastructure/fx';
import { PrismaService } from '@/infrastructure/prisma/prisma.service';
import { S3Service } from '@/infrastructure/s3/s3.service';
import { ProfileService } from '@/modules/identity/application/services';

import { HealthController } from './health.controller';

type Spec = {
  info: { version: string };
  paths: Record<string, Record<string, any>>;
  components: Record<string, any>;
};
const spec = load(
  readFileSync(join(__dirname, '../../../../../docs/api/openapi.yaml'), 'utf8'),
) as Spec;

const ajv = new Ajv({ strict: false, allErrors: true });
addFormats(ajv);
ajv.addSchema({ $id: 'openapi', components: spec.components });

/** Schema of a documented response: paths[path][method].responses[status].content[type].schema */
function documented(path: string, status: number, type = 'application/json') {
  let response = spec.paths[path]?.get?.responses?.[String(status)];
  if (response?.$ref) {
    response = spec.components.responses[response.$ref.split('/').pop()];
  }
  expect(response).toBeDefined();
  const schema = response.content?.[type]?.schema;
  expect(schema).toBeDefined();
  return {
    response,
    schema: JSON.parse(
      JSON.stringify(schema).replaceAll(
        '"#/components',
        '"openapi#/components',
      ),
    ),
  };
}
function expectMatches(path: string, status: number, body: unknown) {
  const validate = ajv.compile(documented(path, status).schema);
  const ok = validate(body);
  if (!ok) console.error(path, status, ajv.errorsText(validate.errors));
  expect(ok).toBe(true);
}

const PRODUCT = new Product(
  'V1StGXR8_Z5jdHi6B-myT',
  'GYP6-0001',
  'Nordic Chair',
  null,
  120,
  40,
  10,
  1,
  '2-3 тижні',
  'ACTIVE',
  'cat-1',
  'sup-1',
  'com-1',
  'dim-1',
  new Date('2026-05-24T14:53:21Z'),
  new Date(),
  { id: 'cat-1', title: 'Стільці', slug: 'chairs' },
  {
    id: 'sup-1',
    name: 'Supplier',
    email: 's@x.ua',
    emailVerified: true,
    image: null,
    role: 'SUPPLIER',
    banned: false,
  },
  {
    id: 'com-1',
    name: 'Oak & Co',
    specializations: ['chairs'],
    verificationStatus: 'VERIFIED',
    ratingAvg: 4.7,
  },
  { id: 'dim-1', width: 45, height: 90, depth: 50 },
  [{ id: 'sp-1', title: 'Кафе', slug: 'cafe' }],
  [],
);

describe(`OpenAPI contract ${spec.info.version} vs running controllers`, () => {
  let app: NestFastifyApplication;
  const get = (url: string) =>
    app.getHttpAdapter().getInstance().inject({ method: 'GET', url });

  beforeAll(async () => {
    spyOn(Logger.prototype, 'warn').mockImplementation(() => {});
    const moduleRef = await Test.createTestingModule({
      controllers: [HealthController, ProductController],
      providers: [
        HealthService,
        ProductService,
        PriceListService,
        PriceListExportService,
        {
          provide: PrismaService,
          useValue: { $queryRaw: () => Promise.resolve([1]) },
        },
        {
          provide: PRODUCT_REPOSITORY,
          useValue: {
            findAll: () =>
              Promise.resolve([
                {
                  id: PRODUCT.id,
                  sku: PRODUCT.sku,
                  title: PRODUCT.title,
                  price: 120,
                },
              ]),
            findOne: (id: string) =>
              Promise.resolve(id === PRODUCT.id ? PRODUCT : null),
          },
        },
        {
          provide: ExchangeRateClient,
          useValue: {
            getRate: () =>
              Promise.resolve({
                rate: 41.25,
                currency: 'USD',
                date: '26.11.2026',
                source: 'live',
                attempts: 1,
              }),
          },
        },
        {
          provide: ConfigService,
          useValue: {
            get: () => 'http://localhost:4566/furniture-wholesale-bucket',
          },
        },
        { provide: ProfileService, useValue: {} },
        { provide: CategoryService, useValue: {} },
        { provide: S3Service, useValue: {} },
      ],
    }).compile();
    app = moduleRef.createNestApplication<NestFastifyApplication>(
      new FastifyAdapter(),
      { logger: false },
    );
    app.setGlobalPrefix('api'); // same as main.ts
    app.enableVersioning({ type: VersioningType.URI, defaultVersion: '1' });
    await app.init();
    await app.getHttpAdapter().getInstance().ready();
  });
  afterAll(() => app?.close());

  it('every documented path exists in the running API (no undocumented 404)', async () => {
    for (const path of Object.keys(spec.paths)) {
      const res = await get(path.replace('{id}', PRODUCT.id));
      expect([path, res.statusCode]).toEqual([path, 200]);
    }
  });

  it('GET /api/v1/health -> 200 Health', async () => {
    const res = await get('/api/v1/health');
    expect(res.statusCode).toBe(200);
    expectMatches('/api/v1/health', 200, res.json());
  });

  it('GET /api/v1/db-health -> 200 DbHealth', async () => {
    const res = await get('/api/v1/db-health');
    expect(res.statusCode).toBe(200);
    expectMatches('/api/v1/db-health', 200, res.json());
  });

  it('GET /api/v1/products/price-list -> 200 PriceList + documented headers', async () => {
    const res = await get('/api/v1/products/price-list');
    expect(res.statusCode).toBe(200);
    expectMatches('/api/v1/products/price-list', 200, res.json());
    const { response } = documented('/api/v1/products/price-list', 200);
    expect(
      response.headers['X-FX-Source'] ?? response.headers['X-FX-Source'],
    ).toBeDefined();
    expect(['live', 'stale-cache', 'unavailable']).toContain(
      res.headers['x-fx-source'],
    );
  });

  it('GET /api/v1/products/price-list/export -> 200 text/csv with Content-Disposition', async () => {
    const res = await get('/api/v1/products/price-list/export');
    expect(res.statusCode).toBe(200);
    documented('/api/v1/products/price-list/export', 200, 'text/csv');
    expect(String(res.headers['content-type'])).toStartWith('text/csv');
    expect(String(res.headers['content-disposition'])).toBe(
      'attachment; filename="price-list-26.11.2026.csv"',
    );
    expect(res.body.startsWith('﻿SKU;Назва;Ціна, UAH;Ціна, USD\r\n')).toBe(
      true,
    );
  });

  it('GET /api/v1/products/{id} -> 200 Product', async () => {
    const res = await get(`/api/v1/products/${PRODUCT.id}`);
    expect(res.statusCode).toBe(200);
    expectMatches('/api/v1/products/{id}', 200, res.json());
  });

  it('GET /api/v1/products/{id} unknown -> 404 ApiError (shared error object)', async () => {
    const res = await get('/api/v1/products/unknown-id');
    expect(res.statusCode).toBe(404);
    expectMatches('/api/v1/products/{id}', 404, res.json());
    expect(res.json()).toEqual({
      statusCode: 404,
      message: 'Product unknown-id not found',
      error: 'Not Found',
    });
  });
});
