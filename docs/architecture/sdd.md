---
title: "SDD — System Design Document"
owner: Sofiia
status: published
review_date: 2027-05-25
tags: [architecture]
---

# SDD — System Design Document: Furniture.Wholesale (Gyp6.sale)

> **Що це:** як система влаштована всередині — контейнери, компоненти, дані, контракти.
> **Де вона працює** — див. [ISD](isd.md). **Чому саме так** — див. [ADR](adr/index.md).
> Джерела істини: `server/src/**` (NestJS), `server/src/infrastructure/prisma/schema.prisma`, Swagger `/docs/swagger`.

## 1. Контекст і призначення

B2B-маркетплейс меблів. **Постачальники** (SUPPLIER) публікують товари й готові комплекти. **Покупці** — ритейлери, дизайнери, HoReCa (RETAILER, DESIGNER, HORECA) — збирають «бандли» під простір (кухня, офіс, номер готелю) і оформлюють оптові замовлення; система розбиває їх на підзамовлення по постачальниках. Оптовий прайс-лист перераховується в гривні за курсом НБУ.

## 2. C4 — рівень 2: контейнери

```mermaid
C4Container
  title Furniture.Wholesale — Container diagram (C4 level 2)
  Person(buyer, "Покупець", "Retailer / Designer / HoReCa")
  Person(supplier, "Постачальник", "Supplier, Admin")
  System_Boundary(gyp6, "Furniture.Wholesale") {
    Container(web, "Web App", "Next.js 16, React 19", "SSR-інтерфейс, проксі /api/*")
    Container(api, "API", "NestJS 11 + Fastify, Bun", "Модульний моноліт: auth, identity, catalog, bundle, order")
    ContainerDb(db, "PostgreSQL 18", "Prisma 7", "Користувачі, компанії, каталог, бандли, замовлення")
    ContainerDb(redis, "Redis 8", "ioredis + BullMQ", "Сесії, OTP, кеш, черга листів")
    ContainerDb(s3, "Object Storage", "S3 / LocalStack", "Фото товарів, логотипи, PDF")
  }
  System_Ext(nbu, "НБУ API", "Курс USD → UAH")
  System_Ext(resend, "Resend", "Транзакційні листи")
  System_Ext(google, "Google OAuth2", "Вхід через Google")
  Rel(buyer, web, "Використовує", "HTTPS")
  Rel(supplier, web, "Використовує", "HTTPS")
  Rel(web, api, "REST /api/v1", "JSON")
  Rel(web, s3, "Файли за presigned URL", "HTTPS")
  Rel(api, db, "SQL", "Prisma adapter-pg")
  Rel(api, redis, "Кеш, сесії, черга", "RESP")
  Rel(api, s3, "Presigned URL", "AWS SDK")
  Rel(api, nbu, "Курс валют", "HTTPS, timeout + retry")
  Rel(api, resend, "Листи", "HTTPS")
  Rel(api, google, "OAuth2", "HTTPS")
  UpdateLayoutConfig($c4ShapeInRow="3", $c4BoundaryInRow="1")
```

### 2.1 C4 — рівень 3: компоненти прайс-листа (модуль `catalog`)

```mermaid
C4Component
  title catalog — price list components (C4 level 3)
  Container_Boundary(catalog, "API: модуль catalog") {
    Component(ctrl, "ProductController", "NestJS controller", "GET /products/price-list, GET /products/price-list/export")
    Component(pls, "PriceListService", "application service", "Товари × курс НБУ → FxQuote, Money")
    Component(exp, "PriceListExportService", "application service", "Прайс-лист → CSV-файл для Excel / 1C")
    Component(csv, "PriceListCsvExporter + TableWriter", "exporters (композиція, ЛР8)", "BOM, ';', CRLF, кома в цінах")
    Component(fx, "ExchangeRateClient", "infrastructure/fx", "timeout + retry + fallback")
  }
  ContainerDb(db, "PostgreSQL", "Prisma", "Товари, ціни USD")
  System_Ext(nbu, "НБУ API", "Курс USD → UAH")
  Rel(ctrl, pls, "getPriceList()")
  Rel(ctrl, exp, "exportCsv()")
  Rel(exp, pls, "getPriceList()")
  Rel(exp, csv, "export(items)")
  Rel(pls, fx, "getRate('USD')")
  Rel(pls, db, "findAll()")
  Rel(fx, nbu, "HTTPS")
```

## 3. Компоненти

Для кожного компонента: відповідальність → з ким взаємодіє → де розгортається (ISD).

### 3.1 Web App — `client/`

- **Відповідальність:** публічний каталог, кабінети (CRM) покупця і постачальника, форми бандлів і замовлень.
- **Взаємодіє:** з [API](#32-api--server) через REST `/api/v1/*` (проксі Next.js, змінна `BACKEND_URL`); з [Object Storage](#35-object-storage) — завантаження файлів за presigned URL.
- **Стек:** Next.js 16, TanStack Query / Form, Zustand, Tailwind 4, shadcn/ui.
- **Розгортання:** [ISD §2, сервіс `frontend`](isd.md#2-топологія-розгортання).

### 3.2 API — `server/`

Модульний моноліт ([ADR-0001](adr/0001-modular-monolith.md)): модулі спілкуються викликами в пам'яті, кожен має шари `application` / `domain` / `infrastructure/api`.

| Модуль | Відповідальність | Ключові класи | Взаємодіє з |
|---|---|---|---|
| `core` | health-check, конфігурація, логування (глобального фільтра винятків немає — помилки у стандартному форматі `HttpException`, див. схему `ApiError` у [контракті](../api/openapi.yaml)) | `HealthController`, `HealthService` | [PostgreSQL](#33-postgresql), [Redis](#34-redis) |
| `auth` | реєстрація, вхід, скидання пароля (Better Auth), RBAC/ABAC (CASL) | `AuthController`, `CaslAbilityFactory` | `identity`, [Redis](#34-redis), Google OAuth |
| `identity` | профіль користувача, OTP-верифікація e-mail, компанії | `UserController`, `CompanyController` | [PostgreSQL](#33-postgresql), [Object Storage](#35-object-storage), Resend |
| `catalog` | товари, категорії, простори, теги, габарити; **оптовий прайс-лист у UAH** | `ProductController`, `ProductService`, `PriceListService`, `ExchangeRateClient`, `Money`, `FxQuote` | [PostgreSQL](#33-postgresql), НБУ API ([ADR-0003](adr/0003-resilient-fx-integration.md)) |
| `catalog` · вивантаження | **CSV-файл прайс-листа для Excel / 1C** (`GET /api/v1/products/price-list/export`, ЛР10) | `PriceListExportService` → `PriceListFile { fileName, mimeType, content, degraded }` | `PriceListService`, `catalog/exporters` |
| `catalog/exporters` | CSV-форматування прайс-листа (композиція, ЛР8) | `PriceListCsvExporter`, `TableWriter`, `EXCEL_UA_CSV` | — |
| `bundle` | бандли користувача і постачальника, fork, публічне посилання | `BundleController`, `BundleService` | `catalog`, [PostgreSQL](#33-postgresql) |
| `order` | оформлення, розбиття на підзамовлення, статуси, склад, листи | `OrderController` → `IOrderPlacement`, `IOrderQueries`, `IOrderStatusWorkflow`, `ISubOrderTransitions` (ЛР8) | `bundle`, `catalog`, [PostgreSQL](#33-postgresql), черга листів у [Redis](#34-redis) |
| `infrastructure/*` | адаптери: `prisma`, `redis`, `s3`, `mail` (BullMQ + Resend), `otp`, `fx`, `casl`, `smart-sku` | `PrismaService`, `RedisService`, `S3Service`, `MailService` | зовнішні сервіси |

- **Розгортання:** [ISD §2, сервіс `backend`](isd.md#2-топологія-розгортання); змінні середовища — [ISD §3](isd.md#3-середовища-і-змінні).

### 3.3 PostgreSQL

Основне сховище з ACID-транзакціями для замовлень ([ADR-0002](adr/0002-postgresql-prisma-data-store.md)). Схема — `schema.prisma`, 8 міграцій. Розгортання і бекап — [ISD §4, §6](isd.md#4-сховища-даних).

### 3.4 Redis

Сесії Better Auth, OTP-коди, кеш, черга BullMQ для листів. Дані відтворювані — [ISD §6](isd.md#6-моніторинг-і-резервне-копіювання).

### 3.5 Object Storage

S3-сумісне сховище (LocalStack у dev). Клієнт завантажує файли напряму за presigned URL від `S3Service`. [ISD §4](isd.md#4-сховища-даних).

### 3.6 Зовнішні системи

- **НБУ API** — курс USD→UAH для прайс-листа; таймаут 500 мс, 3 спроби, fallback на останній відомий курс або на USD з `degraded: true` ([ADR-0003](adr/0003-resilient-fx-integration.md)).
- **Resend** — листи (OTP, підтвердження і статуси замовлень) через чергу BullMQ.
- **Google OAuth2** — вхід через Better Auth.

## 4. Модель даних (ER-фрагмент)

```mermaid
erDiagram
  USER ||--o| PROFILE : has
  PROFILE }o--o| COMPANY : "works for"
  USER ||--o{ PRODUCT : supplies
  COMPANY ||--o{ PRODUCT : manufactures
  CATEGORY ||--o{ PRODUCT : groups
  PRODUCT }o--o{ PRODUCT_TAG : tagged
  USER ||--o{ BUNDLE : owns
  SPACE_TYPE ||--o{ BUNDLE : "for space"
  BUNDLE ||--o{ BUNDLE_ITEM : contains
  BUNDLE_ITEM }o--o| PRODUCT : product
  USER ||--o{ ORDER : places
  ORDER ||--|{ SUB_ORDER : "split by supplier"
  SUB_ORDER ||--|{ ORDER_ITEM : contains
  ORDER_ITEM }o--|| PRODUCT : "snapshot of"
  ORDER ||--o{ NOTIFICATION : notifies
  USER {
    string id PK
    string email UK
    enum role
  }
  PRODUCT {
    string id PK
    string sku UK
    decimal price "USD"
    enum status
  }
  BUNDLE {
    string id PK
    enum bundleType
    string shareToken UK
  }
  ORDER {
    string id PK
    enum status
    decimal totalAmount
    decimal platformFee
  }
  SUB_ORDER {
    string id PK
    enum status
    string supplierId FK
  }
  ORDER_ITEM {
    int quantity
    decimal priceSnapshot
    string skuSnapshot
  }
```

- Ролі: `RETAILER`, `DESIGNER`, `HORECA`, `SUPPLIER`, `ADMIN`.
- Статуси замовлення: `NEW → PROCESSING → SHIPPED → DELIVERED`, а також `CANCELLED`.
- Ціни зберігаються в USD; `OrderItem` фіксує знімок ціни, назви і SKU на момент покупки. `BundleItem` може містити товар або вкладений бандл; бандл може бути fork-ом іншого.

## 5. API-контракти

Каталог усіх маршрутів з доступом і контролерами, формат помилок і аутентифікація — на рівні **API Docs**: [docs/api](../api/index.md). Тут SDD фіксує лише архітектурне правило: контракти між модулями — інтерфейси і DI-токени, а не прямі імпорти класів.

**Внутрішні контракти між модулями (ЛР8, DI-токени):** `ORDER_PLACEMENT`, `ORDER_QUERIES`, `ORDER_STATUS_WORKFLOW`, `SUB_ORDER_TRANSITIONS` — інтерфейси, які інжектить `OrderController`; `ORDER_REPOSITORY`, `PRODUCT_REPOSITORY`, `BUNDLE_READER`, `STOCK_LEDGER` — порти доступу до даних.

## 6. Ключові потоки

1. **Замовлення:** `POST /api/v1/orders` → `OrderPlacementService` перевіряє склад (`StockAvailabilityService`), будує агрегат (`OrderFactory`), у транзакції списує залишки (`PrismaStockLedger`), ставить листи в чергу (`OrderNotificationService` → BullMQ → Resend).
2. **Прайс-лист:** `GET /api/v1/products/price-list` → `PriceListService` паралельно читає товари і курс НБУ → `FxQuote` → `Money`; при збої НБУ — заголовок `X-Degraded: fx`, а не HTTP 500.
3. **CSV-прайс-лист:** `GET /api/v1/products/price-list/export` → `PriceListExportService` бере той самий прайс-лист (з деградацією НБУ) → `createPriceListCsv(currency)` → файл `price-list-<дата курсу>.csv`; при збої НБУ ціни в USD і `X-Degraded: fx`.
4. **Файли:** клієнт просить presigned URL (`POST …/upload-url`) і кладе файл прямо в S3, оминаючи API.

## Пов'язані документи

- [[isd]] — де розгортається кожен компонент
- [[0001-modular-monolith|ADR-0001]] · [[0002-postgresql-prisma-data-store|ADR-0002]] · [[0003-resilient-fx-integration|ADR-0003]] — рішення, що сформували будову
- [API Docs](../api/index.md) — маршрути і контракти
- [[local-setup]] — як запустити систему локально
