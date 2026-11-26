---
title: Рівень 3 — API Docs
owner: Sofiia
status: published
review_date: 2027-02-24
tags: [api]
---

# Рівень 3. API Docs — як інтегруватися?

- **Префікс і версія:** `/api`, версія в URI — `v1`, тобто всі маршрути мають вигляд `/api/v1/...`.
- **Формат помилок:** стандартна відповідь NestJS `{ "statusCode": 404, "message": "...", "error": "Not Found" }`; у помилках валідації `message` — масив рядків.
- **Аутентифікація:** Better Auth — сесія в HttpOnly cookie; вхід через e-mail + пароль або Google OAuth2, верифікація e-mail OTP-кодом; дозволи — CASL за ролями `RETAILER`, `DESIGNER`, `HORECA`, `SUPPLIER`, `ADMIN`.
- **Контракт (API-first, SSOT):** [`openapi.yaml`](openapi.yaml) — OpenAPI 3.0.3, версія `1.1.0` (SemVer), рішення — [[0006-api-first-openapi-contract|ADR-0006]]. З нього рендериться [Swagger UI з Try it out](reference.md) і генерується [клієнтський SDK](sdk.md).
- **Службова довідка розробника:** Swagger UI `http://localhost:4200/docs/swagger`, Scalar `http://localhost:4200/docs/scalar` — генеруються з декораторів коду (code-first) і охоплюють *усі* маршрути, але не є контрактом: обіцянка клієнтам — лише `openapi.yaml`.
- **Проксі фронтенду:** запити Web App на `/api/v1/*` перенаправляються на `BACKEND_URL`.

## Контракт OpenAPI

| Операція (`operationId`) | Метод і шлях | Відповіді | Схема |
|---|---|---|---|
| `getHealth` | GET `/api/v1/health` | 200 | `Health` |
| `getDbHealth` | GET `/api/v1/db-health` | 200 | `DbHealth` |
| `getPriceList` | GET `/api/v1/products/price-list` | 200, 500 | `PriceList` (поле `degraded` — краш-тест ЛР10: збій НБУ → fallback-курс) |
| `exportPriceListCsv` | GET `/api/v1/products/price-list/export` | 200 (`text/csv`), 500 | заголовки `X-FX-Source`, `X-Degraded` |
| `getProductById` | GET `/api/v1/products/{id}` | 200, 400, 404, 500 | `Product` / `ApiError` |

**Правила еволюції контракту** (політика версіонування — [ADR-0006](../architecture/adr/0006-api-first-openapi-contract.md#рішення)):

1. Зміна публічного API починається з PR у `openapi.yaml`, а не з контролера.
2. Нове поле або маршрут — MINOR (`1.1.0 → 1.2.0`); видалення, перейменування, зміна типу або нове обов'язкове поле запиту — MAJOR; уточнення опису — PATCH. Запис — у `CHANGELOG.md`.
3. Злиття вимагає: Spectral — 0 errors; `openapi.contract.spec.ts` зелений (відповіді контролерів валідні за схемами); `doc-audit` `OPENAPI-ROUTES` — кожна операція контракту існує в контролерах.

**Дефект документації, знайдений під час формалізації контракту:** SDD описувала «глобальний фільтр винятків модуля core», але в коді такого фільтра немає — помилки віддає стандартний `HttpException` NestJS. Контракт фіксує фактичний формат (`ApiError`: `statusCode`, `message`, `error`), а SDD виправлено.

## Каталог маршрутів

Повний перелік маршрутів, знайдених у контролерах. Повноту таблиці перевіряє `tools/docs/doc-audit.mjs` (перевірки `API-ROUTES` і `API-PUBLIC`): новий маршрут без рядка тут зупиняє злиття.

| Модуль | Метод | Шлях | Доступ | Призначення | Контролер |
|---|---|---|---|---|---|
| core | GET | `/api/v1` | Public | Welcome endpoint | `health.controller` |
| core | GET | `/api/v1/health` | Public | Health check endpoint | `health.controller` |
| core | GET | `/api/v1/db-health` | Public | Database health check endpoint | `health.controller` |
| core | GET | `/api/v1/auth/ok` | Public | Auth health check endpoint | `health.controller` |
| auth | POST | `/api/v1/auth/sign-up/email` | Public (Better Auth) | Register a new user endpoint | `auth.controller` |
| auth | POST | `/api/v1/auth/sign-in/email` | Public (Better Auth) | Login user endpoint | `auth.controller` |
| auth | POST | `/api/v1/auth/request-password-reset` | Public (Better Auth) | Forgot user password endpoint | `auth.controller` |
| auth | POST | `/api/v1/auth/reset-password` | Public (Better Auth) | Reset user password endpoint | `auth.controller` |
| bundle | GET | `/api/v1/bundles/my` | User | Get bundles owned by the current authenticated user | `bundle.controller` |
| bundle | GET | `/api/v1/bundles/supplier` | Public | Get all active supplier bundles (available for purchase) | `bundle.controller` |
| bundle | GET | `/api/v1/bundles/share/{token}` | Public | Get shared bundle by public token (No Auth Required) | `bundle.controller` |
| bundle | GET | `/api/v1/bundles/{id}` | User | Get bundle by ID | `bundle.controller` |
| bundle | POST | `/api/v1/bundles` | User | Create a new empty bundle | `bundle.controller` |
| bundle | PATCH | `/api/v1/bundles/{id}` | User | Update bundle details (meta / status) | `bundle.controller` |
| bundle | POST | `/api/v1/bundles/{id}/share` | User | Enable public sharing for bundle and generate token | `bundle.controller` |
| bundle | DELETE | `/api/v1/bundles/{id}/share` | User | Disable public sharing for bundle | `bundle.controller` |
| bundle | POST | `/api/v1/bundles/{id}/fork` | User | Fork a public bundle into a new design concept | `bundle.controller` |
| bundle | POST | `/api/v1/bundles/{id}/items` | User | Add product or SUPPLIER bundle to item list | `bundle.controller` |
| bundle | DELETE | `/api/v1/bundles/{id}/items/{itemId}` | User | Remove item row from bundle | `bundle.controller` |
| bundle | DELETE | `/api/v1/bundles/{id}` | User | Delete bundle cascade | `bundle.controller` |
| catalog | GET | `/api/v1/categories` | Public | Get all root categories with children | `category.controller` |
| catalog | GET | `/api/v1/categories/{slug}` | Public | Get category by slug | `category.controller` |
| catalog | POST | `/api/v1/categories` | ADMIN | Create category (admin only) | `category.controller` |
| catalog | GET | `/api/v1/dimension` | Public | Get all product dimensions | `dimension.controller` |
| catalog | GET | `/api/v1/products` | Public | Get all active products | `product.controller` |
| catalog | GET | `/api/v1/products/my` | SUPPLIER, ADMIN | Get my products (supplier only) | `product.controller` |
| catalog | GET | `/api/v1/products/price-list` | Public | Wholesale price list in UAH (NBU exchange rate) | `product.controller` |
| catalog | GET | `/api/v1/products/price-list/export` | Public | Download wholesale price list as CSV for Excel / 1C (`text/csv`, `Content-Disposition: attachment`, `X-FX-Source`, `X-Degraded`) | `product.controller` |
| catalog | GET | `/api/v1/products/{id}` | Public | Get product by id | `product.controller` |
| catalog | POST | `/api/v1/products` | User | Create product (supplier only) | `product.controller` |
| catalog | PATCH | `/api/v1/products/{id}` | User | Update product (owner only) | `product.controller` |
| catalog | PATCH | `/api/v1/products/{id}/status` | User | Update product status (owner only) | `product.controller` |
| catalog | DELETE | `/api/v1/products/{id}` | User | Delete product (owner only) | `product.controller` |
| catalog | POST | `/api/v1/products/upload-url` | User | Get presigned URL for product image upload | `product.controller` |
| catalog | GET | `/api/v1/spaces` | Public | Get all space types | `space.controller` |
| catalog | GET | `/api/v1/spaces/{slug}` | Public | Get space by slug | `space.controller` |
| catalog | GET | `/api/v1/tags` | Public | Get all product tags | `tag.controller` |
| catalog | GET | `/api/v1/tags/{slug}` | Public | Get tag by slug | `tag.controller` |
| identity | GET | `/api/v1/company/tax/{taxId}` | Public | Find company by tax id | `company.controller` |
| identity | PATCH | `/api/v1/company/my` | User | Update company profile of the logged-in supplier | `company.controller` |
| identity | POST | `/api/v1/company/my/upload-url/logo` | User | Get presigned URL for company logo upload (PNG only) | `company.controller` |
| identity | POST | `/api/v1/company/my/upload-url/banner` | User | Get presigned URL for company banner upload (PNG only) | `company.controller` |
| identity | POST | `/api/v1/company/my/upload-url/terms` | User | Get presigned URL for company terms upload (PDF only) | `company.controller` |
| identity | GET | `/api/v1/company/{id}` | Public | Find company by id | `company.controller` |
| identity | GET | `/api/v1/user/me` | User | Return user object endpoint | `user.controller` |
| identity | GET | `/api/v1/user/check-session` | User | Check session endpoint | `user.controller` |
| identity | GET | `/api/v1/user/resend-otp` | User | Resend OTP endpoint | `user.controller` |
| identity | POST | `/api/v1/user/verify-email` | User | Verify email endpoint | `user.controller` |
| order | POST | `/api/v1/orders` | User | Create a new order from active space bundle items | `order.controller` |
| order | GET | `/api/v1/orders/my` | User | Get current user placed orders | `order.controller` |
| order | GET | `/api/v1/orders/received` | User | Get orders received by the supplier | `order.controller` |
| order | GET | `/api/v1/orders/{id}` | User | Get details of a single order or sub-order | `order.controller` |
| order | PATCH | `/api/v1/orders/{id}/status` | User | Update status of order or sub-order | `order.controller` |
| order | POST | `/api/v1/orders/check-stock` | User | Check stock availability for items | `order.controller` |

**Внутрішні контракти між модулями (ЛР8, DI-токени):** `ORDER_PLACEMENT`, `ORDER_QUERIES`, `ORDER_STATUS_WORKFLOW`, `SUB_ORDER_TRANSITIONS` — інтерфейси, які інжектить `OrderController`; `ORDER_REPOSITORY`, `PRODUCT_REPOSITORY`, `BUNDLE_READER`, `STOCK_LEDGER` — порти доступу до даних.

**Контракти поведінки для QA:** bun-тести поруч із кодом (`*.spec.ts`), мутаційні тести Stryker (ЛР5), k6-сценарії `perf/price-list.k6.js` (ЛР2), формат CSV — `price-list-csv.spec.ts`, вивантаження — `price-list-export.service.spec.ts`. Запуск: `cd server && bun test`.

## Пов'язані документи

- [[0006-api-first-openapi-contract|ADR-0006]] — чому API-first, а не code-first
- [[sdd]] — компоненти, що реалізують ці маршрути
- [[isd]] — де працює API і які змінні середовища потрібні
- [[0003-resilient-fx-integration|ADR-0003]] — чому прайс-лист не падає при збої НБУ
