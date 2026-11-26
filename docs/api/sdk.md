---
title: Клієнтський SDK (OpenAPI Generator)
owner: Sofiia
status: published
review_date: 2027-02-24
tags: [api, developer]
---

# Клієнтський SDK

SDK генерується з того самого контракту [`openapi.yaml`](openapi.yaml) — його не пишуть руками, тому типи клієнта не можуть відстати від контракту.

```bash
docker run --rm -v "${PWD}:/local" openapitools/openapi-generator-cli:v7.17.0 generate \
  -i /local/docs/api/openapi.yaml -g typescript-fetch -o /local/sdk/client \
  --additional-properties=npmName=@gyp6/catalog-sdk,npmVersion=1.1.0,supportsES6=true
```

Результат — пакет `sdk/client` (у `.gitignore`, генерується заново за потреби):

| Файл | Що містить |
|---|---|
| `src/apis/HealthApi.ts` | `getHealth()`, `getDbHealth()` |
| `src/apis/CatalogApi.ts` | `getPriceList()`, `exportPriceListCsv()`, `getProductById({ id })` |
| `src/models/*.ts` | `PriceList`, `PriceListItem`, `Product`, `Manufacturer`, `InfoObject`, `Dimension`, `Health`, `DbHealth`, `ApiError` |
| `src/runtime.ts` | `Configuration`, базовий HTTP-клієнт `fetch` |

Імена методів — це `operationId` контракту; правило Spectral `gyp6-operation-id-camel` гарантує, що вони валідні camelCase.

```typescript
import { CatalogApi, Configuration } from '@gyp6/catalog-sdk';

const catalog = new CatalogApi(new Configuration({ basePath: 'http://localhost:4200' }));
const list = await catalog.getPriceList();
console.log(list.currency, list.rate, list.items.length, list.degraded);
```
