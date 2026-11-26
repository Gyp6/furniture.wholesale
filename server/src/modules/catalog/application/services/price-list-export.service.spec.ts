// Lab 10 — behaviour lock for the price list download (crash test of documentation decay).
import { describe, expect, it } from 'bun:test';

import { PriceListExportService } from './price-list-export.service';

const list = {
  currency: 'UAH',
  rate: 41.25,
  rateDate: '2026-11-26',
  rateSource: 'live' as const,
  degraded: false,
  fxAttempts: 1,
  items: [
    {
      id: 'p1',
      sku: 'GYP6-0001',
      title: 'Nordic Chair',
      priceUsd: 120,
      price: 4950,
    },
  ],
};

describe('PriceListExportService', () => {
  const service = new PriceListExportService({
    getPriceList: async () => list,
  } as any);

  it('returns an Excel/1C CSV file named after the NBU rate date', async () => {
    const file = await service.exportCsv();
    expect(file.fileName).toBe('price-list-2026-11-26.csv');
    expect(file.mimeType).toContain('text/csv');
    expect(file.content.startsWith('﻿')).toBe(true);
    expect(file.content).toContain('GYP6-0001;Nordic Chair;4950,00');
    expect(file.degraded).toBe(false);
  });

  it('keeps the degradation flag when NBU is down', async () => {
    const down = new PriceListExportService({
      getPriceList: async () => ({
        ...list,
        currency: 'USD',
        rate: null,
        rateSource: 'unavailable',
        degraded: true,
      }),
    } as any);
    const file = await down.exportCsv();
    expect(file.degraded).toBe(true);
    expect(file.content).toContain('Ціна, USD');
  });
});
