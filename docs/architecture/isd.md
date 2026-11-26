---
title: "ISD — Infrastructure Specification"
owner: Sofiia
status: published
review_date: 2027-02-24
tags: [architecture, ops]
---

# ISD — Infrastructure Specification Document: Furniture.Wholesale

> **Що це:** де і на чому працює система — середовища, контейнери, змінні, CI/CD, моніторинг, бекапи.
> Внутрішня будова компонентів — у [SDD](sdd.md). Секрети тут **не** зберігаються: лише назви змінних.

## 1. Огляд середовищ

| Середовище | Де | Як піднімається | Призначення |
|---|---|---|---|
| **dev** | ноутбук розробника | `make env-up` (`deploy/docker-compose.yaml`) + `bun run dev` у `server/` і `client/` | розробка, налагодження |
| **test** | Docker на машині розробника / CI | `docker compose -f deploy/lab2/docker-compose.yaml up -d --build` | навантажувальні (k6) і стійкісні тести, fault injection НБУ |
| **production** | Linux VPS, Docker Compose | `make prod-up` (`deploy/docker-compose.prod.yaml`) | робочий сервіс gyp6.sale |

## 2. Топологія розгортання

### 2.1 Production — `deploy/docker-compose.prod.yaml`

```mermaid
flowchart LR
  user((Користувач)) -->|HTTPS| proxy[reverse proxy на VPS]
  proxy -->|127.0.0.1:3000| frontend
  frontend -->|http://backend:4200| backend
  migrate[/migrate one-shot/] -->|prisma migrate deploy| postgres
  backend -.->|після migrate| migrate
  backend --> postgres[(postgres)]
  backend --> redis[(redis)]
  backend --> localstack[(localstack S3)]
  frontend --> localstack
```

| Сервіс | Образ | Порти | Дані | Залежить від | Компонент SDD |
|---|---|---|---|---|---|
| `postgres` | `postgres:18.3-bookworm` | 5432 | volume `out/pg-data`; healthcheck `pg_isready` | — | [PostgreSQL](sdd.md#33-postgresql) |
| `migrate` | `furniture-api:latest`, one-shot `bunx prisma migrate deploy` | — | — | `postgres` (healthy) | [PostgreSQL](sdd.md#33-postgresql) — схема |
| `redis` | `redis:8.2.5-bookworm` | 6379 | без постійних даних | — | [Redis](sdd.md#34-redis) |
| `localstack` | `gresau/localstack-persist` | 4566 | volume `out/localstack-data` | — | [Object Storage](sdd.md#35-object-storage) |
| `backend` | `furniture-api:latest` (`server/Dockerfile.api`) | 4200 (внутрішній) | — | `migrate` (completed), `redis`, `localstack` | [API](sdd.md#32-api--server) |
| `frontend` | `furniture-web:latest` | 127.0.0.1:3000 | — | `backend`, `localstack` | [Web App](sdd.md#31-web-app--client) |

Порядок підняття (з `depends_on`, перевіряється `tools/docs/doc-audit.mjs`):

startup-order (prod): `postgres → migrate → redis → localstack → backend → frontend`

> Міграції БД застосовує one-shot сервіс `migrate`: `backend` стартує лише після його успішного завершення, а він — після healthcheck `postgres`. Якщо міграція впала, `backend` не підніметься: дивитися `docker logs migrate`.

### 2.2 Dev — `deploy/docker-compose.yaml`

| Сервіс | Образ | Порти | Призначення |
|---|---|---|---|
| `redis` | `redis:8.2.5-bookworm` | 6379 | сесії, OTP, черга |
| `localstack` | `gresau/localstack-persist` | 4566, 4510–4559 | S3 (bucket — `make s3-setup`, CORS — `make s3-cors`) |

PostgreSQL у dev — локальний сервер або контейнер; схема: `bunx prisma db push`, дані: `bunx prisma db seed`.

### 2.3 Test — `deploy/lab2/docker-compose.yaml` (ЛР2, ЛР5)

`postgres` (healthcheck) → `migrate` (one-shot: `prisma migrate deploy` + seed) → `api` (`cpus: 1.0`, `mem_limit: 768m`); поруч `redis`, `fake-nbu` (імітація НБУ з `/__chaos`), `k6` (генератор навантаження). Інструкція — [deploy/lab2/README.md](https://github.com/Gyp6/furniture.wholesale/blob/main/deploy/lab2/README.md).

## 3. Середовища і змінні

Шаблони: `server/.env.example`, `client/.env.example`, кореневий `.env.example` (для compose / Makefile). Production бере `env/.env.api` і `env/.env.web` на VPS.

| Група | Змінні (`server/.env`) | dev | test (lab2) | production |
|---|---|---|---|---|
| HTTP | `NODE_ENV`, `HTTP_PORT`, `HTTP_HOST`, `HTTP_CORS`, `BACKEND_URL`, `FRONTEND_URL` | development, 4200 | production, 4200 | production, 4200 |
| Auth | `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `JWT_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | локальні | тестові | секрети VPS |
| БД | `DATABASE_URL` | локальний PG | `postgres` у compose | `postgres` у compose |
| Redis | `REDIS_HOST`, `REDIS_PORT`, `REDIS_USER`, `REDIS_PASSWORD` | localhost | `redis` | `redis` |
| S3 | `S3_REGION`, `S3_ENDPOINT`, `S3_BUCKET_NAME`, `S3_ACCESS_KEY`, `S3_SECRET_KEY` | LocalStack | — | LocalStack-persist |
| Пошта | `RESEND_API_KEY`, `RESEND_MAIL_FROM` | тестовий ключ | — | робочий ключ |
| FX (ЛР2) | `FX_API_URL`, `FX_RESILIENCE_ENABLED`, `FX_TIMEOUT_MS`, `FX_MAX_ATTEMPTS`, `FX_RETRY_BASE_MS` | НБУ | `fake-nbu:4300` | НБУ |

`HTTP_CORS` — список origin через кому. На стенді ЛР2 додатково дозволені `http://localhost:8000` (`mkdocs serve`) і `https://gyp6.github.io` (сайт документації), щоб кнопка **Try it out** у [Swagger UI](../api/reference.md) могла звертатися до API.

Клієнт (`client/.env`): `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_BA_API_URL`, `NEXT_PUBLIC_BA_BASE_PATH`, `NEXT_PUBLIC_S3_URL`, `BACKEND_URL`, `FRONTEND_URL`.

## 4. Сховища даних

| Сховище | Що зберігає | Персистентність | Відновлення |
|---|---|---|---|
| PostgreSQL 18 | усі бізнес-дані | volume `out/pg-data` на VPS | `pg_dump` + міграції Prisma (8 шт.) |
| Redis 8 | сесії, OTP, кеш курсу, черга листів | у пам'яті | не потрібне: дані відтворюються (користувачі перелогіняться) |
| LocalStack S3 (persist) | зображення, логотипи, PDF умов | volume `out/localstack-data` | копія bucket через `rclone` |

## 5. CI/CD і Quality Gates

**GitHub Actions:** `.github/workflows/complexity-hotspots.yml` (ЛР7), `.github/workflows/docs-gate.yml` (ЛР10) і `.github/workflows/docs.yml` (ЛР11).

| Тригер | Стадії | Результат |
|---|---|---|
| **Complexity & Hotspots** — `push`, `pull_request`, `workflow_dispatch` | checkout з повною історією → Lizard 1.25.0 (pinned) → churn з `git log` → `tools/metrics/hotspots.py` | артефакт `complexity-report`, звіт у Step Summary |
| **Docs Gate** (`.github/workflows/docs-gate.yml`, ЛР10) — `push`, `pull_request`, `workflow_dispatch` | checkout з повною історією → Node 22 → `tools/docs/docs-gate.mjs --base <база PR>` → `tools/docs/doc-audit.mjs` | ❌ блокує зміну коду / compose / CI без оновлення SDD / ISD / README; артефакт `doc-audit` |
| **Docs** (`.github/workflows/docs.yml`, ЛР11) — `push` / `pull_request` зі змінами `docs/`, `mkdocs.yml`, README, контракту або `server/src`, `workflow_dispatch` | checkout з повною історією → Python 3.13 + `docs/requirements.txt` → markdownlint → Spectral → `review-audit.mjs` → `doc-audit.mjs` → контрактний тест (Bun) → TypeDoc → `mkdocs build --strict` → `upload-pages-artifact` → `deploy-pages` (гілки `main`, `lab11-dac`) | ❌ будь-яке попередження strict-збірки, помилка Spectral / markdownlint, прострочений `review_date` або дрейф контракту блокують злиття; сайт — <https://gyp6.github.io/furniture.wholesale/> (середовище `github-pages`) |

**Локальні ворота якості (запускаються розробником перед злиттям):**

| Ворота | Команда | Поріг | ЛР |
|---|---|---|---|
| SonarQube Quality Gate | `bun run sonar` (`scripts/sonar-scan.ps1`) | Sonar way | 1 |
| Продуктивність / стійкість | `bun run perf:normal`, `bun run perf:gate` | медіана p95 і error rate з 3 прогонів k6 | 2, 5 |
| Збалансовані ворота | `bun run quality:balanced` | line coverage ≥ 80 % **і** mutation score (Stryker) | 5 |
| Цикломатична складність | pre-commit hook (`tools/hooks/pre-commit`, husky) | CC ≤ 10 для змінених `.ts` | 6 |
| ООП-метрики | `bun run metrics:ck` | орієнтир CBO ≤ 8, LCOM ≤ 0,2 (звіт, не блокує) | 8 |
| Технічний борг | `bun run economics:ledger` | NPV₆ > 0 | 9 |
| Актуальність документації | `bun run docs:gate`, `bun run docs:audit` | 0 дрейфу, 0 прострочених переглядів ([регламент](../developer/maintenance.md)) | 10 |

**Збірка і реліз production:** `docker build -f server/Dockerfile.api -t furniture-api:latest server`, збірка `furniture-web` з `client/`, далі `make prod-up`. **Відкат:** повернути попередній тег образу (`docker tag furniture-api:<prev> furniture-api:latest`) і `make prod-up`; міграції Prisma лише вперед, тому відкат схеми — через відновлення бекапу (§6).

## 6. Моніторинг і резервне копіювання

**Моніторинг:**

- `GET /api/v1/health` — процес живий; `GET /api/v1/db-health` — з'єднання з PostgreSQL; `GET /api/v1/auth/ok` — Better Auth.
- Заголовки `X-Degraded: fx`, `X-FX-Source`, `X-FX-Attempts` на прайс-листі — сигнал деградації інтеграції з НБУ (ЛР2).
- Логи — `LoggingInterceptor` / `LoggingPlugin` у stdout контейнера: `docker logs backend`.
- `restart: always` для всіх production-сервісів.

**Резервне копіювання і цілі відновлення:**

| Дані | Політика | RPO (допустима втрата) | RTO (допустимий час відновлення) |
|---|---|---|---|
| PostgreSQL | щоденний `pg_dump` о 03:00 на VPS + копія поза VPS, зберігати 14 днів ¹ | **24 год** | **4 год** |
| S3-файли | щотижнева синхронізація bucket через `rclone` | 7 днів | 8 год |
| Redis | без бекапу | n/a | 5 хв (перезапуск контейнера) |
| Конфігурація | код, compose і `.env.example` — у Git; секрети `env/*.env` — у менеджері паролів власника | 0 | 1 год |

¹ Цільова політика. Зараз дамп робить вручну власник VPS (Max) — автоматизація cron і тест відновлення внесені в план усунення single point of knowledge ([handover](../developer/handover.md#4-декларація-bus-factor), план п. 3).

Процедура відновлення БД: `docker compose -f deploy/docker-compose.prod.yaml stop backend` → `psql < backup.sql` → `make prod-up` (сервіс `migrate` доверне схему) → перевірити `/api/v1/db-health`.

## Пов'язані документи

- [[sdd]] — компоненти, які тут розгортаються
- [[0003-resilient-fx-integration|ADR-0003]] — тестовий стенд fake НБУ
- [[maintenance]] — правило «зміна коду = зміна документації»
- [[handover]] — темні зони production і план Bus Factor
