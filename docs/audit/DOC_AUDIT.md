---
title: Аудит актуальності документації
owner: Sofiia
status: published
review_date: 2027-02-24
tags: [architecture, ops]
generated: tools/docs/doc-audit.mjs
---

# Documentation Decay Audit — Furniture.Wholesale

> Згенеровано: `node tools/docs/doc-audit.mjs` · HEAD `61713a8` · дата аудиту 2026-11-26 · пороги: > 90 днів підозрілий, > 180 днів застарілий, > 20 комітів коду без оновлення документа = дрейф

**Статус: ✅ PASS — документація актуальна** · decay 0 · dead 0 · вердиктів не виконано 0 · дрейф 0

## 1. Інвентаризаційний реєстр

| # | Документ | Розташування | Тип | Категорія | Аудиторія | Не покриває | Власник |
|---:|---|---|---|---|---|---|---|
| 1 | README.md (кореневий) | `README.md` | продукт | технічна, експлуатаційна | новачок, розробники, DevOps, бізнес | QA | Sofiia |
| 2 | SDD — System Design Document | `docs/architecture/sdd.md` | продукт | архітектурна, технічна | розробники, QA | DevOps | Sofiia |
| 3 | ISD — Infrastructure Specification | `docs/architecture/isd.md` | продукт | експлуатаційна | DevOps, QA | бізнес | Sofiia |
| 4 | ADR index + ADR-0002…0004 | `docs/architecture/adr` | процес | архітектурна | розробники, бізнес | QA, DevOps | Sofiia |
| 5 | Матриця покриття аудиторій | `docs/architecture/audience-coverage.md` | продукт | архітектурна | розробники, QA, DevOps, бізнес |  | Sofiia |
| 6 | Регламент підтримки документації | `docs/developer/maintenance.md` | продукт | експлуатаційна | розробники, QA, DevOps, бізнес |  | Sofiia |
| 7 | CI: docs-gate.yml | `.github/workflows/docs-gate.yml` | продукт | експлуатаційна | DevOps, розробники | бізнес | Sofiia |
| 8 | Handover package + Bus Factor | `docs/developer/handover.md` | продукт | експлуатаційна | новачок, розробники, DevOps, бізнес |  | Sofiia |
| 9 | API Docs: каталог маршрутів (рівень 3) | `docs/api/index.md` | продукт | технічна | розробники, QA, бізнес | DevOps | Sofiia |
| 10 | OpenAPI-контракт публічного API (SSOT, рівень 3) | `docs/api/openapi.yaml` | продукт | технічна | розробники, QA, бізнес | DevOps | Sofiia |
| 11 | Developer Docs (рівень 2) | `docs/developer/index.md` | продукт | експлуатаційна | новачок, розробники | бізнес | Sofiia |
| 12 | MkDocs: конфігурація сайту бази знань | `mkdocs.yml` | продукт | експлуатаційна | розробники, DevOps | бізнес | Sofiia |
| 13 | server/README.md | `server/README.md` | продукт | експлуатаційна | розробники | QA, DevOps, бізнес | Max |
| 14 | client/README.md | `client/README.md` | продукт | експлуатаційна | розробники | QA, DevOps, бізнес | Max |
| 15 | SAD-001 Internal View | `docs/archive/SAD-001-internal-view.md` | продукт | архітектурна | розробники | QA, DevOps, бізнес | Max |
| 16 | ADR-001 System Style (модульний моноліт) | `docs/architecture/adr/0001-modular-monolith.md` | процес | архітектурна | розробники, бізнес | QA, DevOps | Max |
| 17 | API contract & specification | `docs/archive/api-contract-specification.md` | продукт | технічна | розробники, QA | DevOps, бізнес | Max |
| 18 | Data contracts specification | `docs/archive/data-contracts-specification.md` | продукт | технічна | розробники, QA | DevOps, бізнес | Max |
| 19 | Data flow & interaction | `docs/archive/data-flow.md` | продукт | архітектурна | розробники | QA, DevOps, бізнес | Max |
| 20 | Code style guide | `docs/developer/code-style.md` | процес | технічна | розробники, QA | DevOps, бізнес | Max |
| 21 | Пояснювальна записка (MVP) | `docs/archive/EXPLANATORY_NOTE.md` | процес | архітектурна | бізнес | розробники, QA, DevOps | Max |
| 22 | Test Summary Report (MVP) | `docs/archive/TEST_SUMMARY.md` | процес | технічна | QA, бізнес | розробники, DevOps | Max |
| 23 | OpenAPI / Swagger / Postman snapshot | `server/docs` | продукт | технічна | розробники, QA | DevOps, бізнес | Max |
| 24 | Pull request template | `.github/pull_request_template.md` | процес | експлуатаційна | розробники, QA | DevOps, бізнес | Sofiia |
| 25 | CI: complexity-hotspots.yml | `.github/workflows/complexity-hotspots.yml` | продукт | експлуатаційна | DevOps, розробники | QA, бізнес | Sofiia |
| 26 | Lab 2 test stand README | `deploy/lab2/README.md` | продукт | експлуатаційна | DevOps, QA | розробники, бізнес | Sofiia |
| 27 | Makefile (цілі env-up / prod-up / s3-*) | `Makefile` | продукт | експлуатаційна | DevOps, розробники | QA, бізнес | Max |
| 28 | CONTRIBUTORS.md | `CONTRIBUTORS.md` | процес | експлуатаційна | бізнес | розробники, QA, DevOps | Max |
| 29 | UI-макети (docs/design/*.png) | `docs/design` | продукт | технічна | бізнес, розробники, QA | DevOps | Max |
| 30 | Marketing kit (branding, pitch, SWOT) | `docs/marketing_kit` | процес | технічна | бізнес | розробники, QA, DevOps | Max |
| 31 | Повідомлення комітів (Conventional Commits) | git log | процес | технічна | розробники | QA, DevOps, бізнес | Sofiia |
| 32 | Трекер задач (GitHub Issues / PR) | GitHub PR / #N | процес | технічна | розробники, бізнес | QA, DevOps | Max |
| 33 | Коментарі та JSDoc у коді | `server/src` | продукт | технічна | розробники | QA, DevOps, бізнес | Sofiia |
| 34 | Звіти ЛР1–9 (lab1…lab9, .docx) | поза репозиторієм | процес | технічна, архітектурна | бізнес | розробники, QA, DevOps | Sofiia |

## 2. Метрики актуальності (Git CLI)

| # | Документ | Останнє оновлення | Вік, днів | Клас | Комітів документа | Комітів коду (усього) | Комітів коду після оновлення | Вхідні посилання | Згадки за 30 днів | Свідчення використання | Споживач |
|---:|---|---|---:|---|---:|---:|---:|---:|---:|---|---|
| 1 | README.md (кореневий) | 2026-11-26 | 0 | fresh | 11 | 90 | 0 | 10 | 0 | головна сторінка репозиторію GitHub; посилання з pull_request_template | так |
| 2 | SDD — System Design Document | 2026-11-26 | 0 | fresh | 3 | 47 | 0 | 0 | 0 | посилання з README («Карта документації»), ISD, ADR | так |
| 3 | ISD — Infrastructure Specification | 2026-11-26 | 0 | fresh | 3 | 23 | 0 | 0 | 0 | посилання з README і SDD | так |
| 4 | ADR index + ADR-0002…0004 | 2026-11-26 | 0 | fresh | 4 | — | — | 2 | 1 | посилання з README і SDD | так |
| 5 | Матриця покриття аудиторій | 2026-11-26 | 0 | fresh | 2 | — | — | 0 | 1 | ЛР10, перевірка паспорта | так |
| 6 | Регламент підтримки документації | 2026-11-26 | 0 | fresh | 2 | — | — | 0 | 0 | посилання з README, PR template, CI docs-gate | так |
| 7 | CI: docs-gate.yml | 2026-11-26 | 0 | fresh | 1 | 6 | 4 | 2 | 1 | запускається на кожен push / PR | так |
| 8 | Handover package + Bus Factor | 2026-11-26 | 0 | fresh | 2 | — | — | 0 | 0 | посилання з README («Карта документації»), ISD | так |
| 9 | API Docs: каталог маршрутів (рівень 3) | 2026-11-26 | 0 | fresh | 3 | 47 | 0 | 2 | 0 | навігація сайту MkDocs, README | так |
| 10 | OpenAPI-контракт публічного API (SSOT, рівень 3) | 2026-11-26 | 0 | fresh | 1 | 39 | 0 | 10 | 1 | Swagger UI на сайті MkDocs, SDK, контрактний тест | так |
| 11 | Developer Docs (рівень 2) | 2026-11-26 | 0 | fresh | 1 | — | — | 1 | 0 | навігація сайту MkDocs, README | так |
| 12 | MkDocs: конфігурація сайту бази знань | 2026-11-26 | 0 | fresh | 2 | 18 | 1 | 7 | 1 | CI docs.yml, локальна збірка | так |
| 13 | server/README.md | — | — | видалено | — | — | — | — | — | немає — шаблон NestJS CLI, жодних посилань | **ні** |
| 14 | client/README.md | — | — | видалено | — | — | — | — | — | немає — шаблон create-next-app | **ні** |
| 15 | SAD-001 Internal View | 2026-11-26 | 0 | fresh | 1 | 50 | 1 | 1 | 0 | немає посилань з README чи інших документів | так |
| 16 | ADR-001 System Style (модульний моноліт) | 2026-11-26 | 0 | fresh | 1 | 50 | 1 | 0 | 0 | посилання з README («Архітектурний стиль») | так |
| 17 | API contract & specification | 2026-11-26 | 0 | fresh | 1 | 47 | 1 | 1 | 0 | посилання з README («Гайди та стандарти») | так |
| 18 | Data contracts specification | 2026-11-26 | 0 | fresh | 1 | 41 | 0 | 1 | 0 | немає посилань | так |
| 19 | Data flow & interaction | 2026-11-26 | 0 | fresh | 1 | 39 | 0 | 1 | 0 | посилання з README («Потік даних») | так |
| 20 | Code style guide | 2026-11-26 | 0 | fresh | 2 | 88 | 0 | 1 | 0 | посилання з README і pull_request_template | так |
| 21 | Пояснювальна записка (MVP) | 2026-11-26 | 0 | fresh | 1 | 88 | 1 | 1 | 0 | немає — навчальна звітність здачі MVP (червень) | так |
| 22 | Test Summary Report (MVP) | 2026-11-26 | 0 | fresh | 1 | 51 | 1 | 1 | 0 | немає | так |
| 23 | OpenAPI / Swagger / Postman snapshot | 2026-11-26 | 0 | fresh | 4 | 39 | 1 | 2 | 0 | немає посилань; актуальна специфікація генерується сервером на /docs/openapi.yaml | так |
| 24 | Pull request template | 2026-11-26 | 0 | fresh | 3 | 88 | 1 | 1 | 0 | відкривається автоматично при кожному PR на GitHub | так |
| 25 | CI: complexity-hotspots.yml | 2026-11-08 | 18 | fresh | 1 | 5 | 1 | 1 | 0 | запускається на кожен push / PR (ЛР7), артефакт hotspots | так |
| 26 | Lab 2 test stand README | 2026-11-05 | 21 | fresh | 1 | 5 | 2 | 2 | 0 | використовувався в ЛР2, ЛР5 (k6, стабільність) | так |
| 27 | Makefile (цілі env-up / prod-up / s3-*) | 2026-11-26 | 0 | fresh | 5 | 12 | 2 | 5 | 2 | викликається з README Quick Start | так |
| 28 | CONTRIBUTORS.md | 2026-06-08 | 171 | suspicious | 10 | — | — | 3 | 0 | посилання з README («Команда розробки») | так |
| 29 | UI-макети (docs/design/*.png) | 2026-11-26 | 0 | fresh | 3 | 54 | 0 | 2 | 0 | немає посилань; оригінали — у Figma | так |
| 30 | Marketing kit (branding, pitch, SWOT) | 2026-11-26 | 0 | fresh | 5 | — | — | 2 | 0 | немає споживача в інженерній команді | так |
| 31 | Повідомлення комітів (Conventional Commits) — 109/156 комітів у форматі Conventional Commits | 2026-11-26 | 0 | fresh | 156 | — | — | — | 34 | git log / git blame при кожному розборі змін | так |
| 32 | Трекер задач (GitHub Issues / PR) — 21 комітів з посиланням #N на PR / issue | 2026-06-24 | 155 | suspicious | 21 | — | — | — | 0 | посилання #N у повідомленнях комітів | так |
| 33 | Коментарі та JSDoc у коді — 288 рядків коментарів у 276 файлах server/src | 2026-11-26 | 0 | fresh | — | — | — | — | — | читаються разом з кодом | так |
| 34 | Звіти ЛР1–9 (lab1…lab9, .docx) — поза Git — метрики не знімаються | — | — | n/a | — | — | — | — | — | здаються викладачу; поза Git (.git/info/exclude) | **ні** |

## 3. Діагноз антипатернів

**Documentation Decay** (документ продукту описує вже іншу систему: вік > 180 днів або > 20 комітів коду без оновлення): немає.

**Dead Documentation** (документ без споживача): немає.

## 4. Структурний дрейф паспорта

| Перевірка | Аудиторія | Документ | Результат | Деталі |
|---|---|---|---|---|
| API-ROUTES | розробники, QA | `docs/api/index.md` | ✅ | 54/54 маршрутів у каталозі |
| API-PUBLIC | новачок, бізнес | `docs/api/index.md` | ✅ | 19/19 публічних маршрутів позначено Public |
| OPENAPI-ROUTES | розробники, інтегратори | `docs/api/openapi.yaml` | ✅ | 5/5 операцій контракту реалізовано в контролерах |
| ISD-PROD | DevOps | `docs/architecture/isd.md` | ✅ | 6/6 production-сервісів у таблиці §2.1 |
| ISD-SERVICES | DevOps | `docs/architecture/isd.md` | ✅ | 9/9 сервісів compose описано |
| ISD-ORDER | DevOps | `docs/architecture/isd.md` | ✅ | фактичний порядок: postgres → migrate → redis → localstack → backend → frontend; в ISD: postgres → migrate → redis → localstack → backend → frontend |
| PASSPORT | усі | `docs/**/*.md` | ✅ | 31/31 сторінок з валідним паспортом і review_date у майбутньому |

## 5. Паспорти сторінок (front matter)

| Сторінка | Власник | Статус | review_date | Стан |
|---|---|---|---|---|
| `docs/api/index.md` | Sofiia | published | 2027-02-24 | ✅ |
| `docs/api/reference.md` | Sofiia | published | 2027-02-24 | ✅ |
| `docs/api/sdk.md` | Sofiia | published | 2027-02-24 | ✅ |
| `docs/architecture/adr/0001-modular-monolith.md` | Max | published | 2027-05-25 | ✅ |
| `docs/architecture/adr/0002-postgresql-prisma-data-store.md` | Max | published | 2027-05-25 | ✅ |
| `docs/architecture/adr/0003-resilient-fx-integration.md` | Sofiia | published | 2027-05-25 | ✅ |
| `docs/architecture/adr/0004-documentation-as-code.md` | Sofiia | published | 2027-05-25 | ✅ |
| `docs/architecture/adr/0005-documentation-pyramid-mkdocs.md` | Sofiia | published | 2027-05-25 | ✅ |
| `docs/architecture/adr/0006-api-first-openapi-contract.md` | Sofiia | published | 2027-05-25 | ✅ |
| `docs/architecture/adr/index.md` | Sofiia | published | 2027-05-25 | ✅ |
| `docs/architecture/audience-coverage.md` | Sofiia | published | 2027-05-25 | ✅ |
| `docs/architecture/index.md` | Sofiia | published | 2027-05-25 | ✅ |
| `docs/architecture/isd.md` | Sofiia | published | 2027-02-24 | ✅ |
| `docs/architecture/sdd.md` | Sofiia | published | 2027-05-25 | ✅ |
| `docs/archive/EXPLANATORY_NOTE.md` | Max | deprecated | 2026-11-26 | ✅ |
| `docs/archive/SAD-001-internal-view.md` | Max | deprecated | 2026-11-26 | ✅ |
| `docs/archive/TEST_SUMMARY.md` | Max | deprecated | 2026-11-26 | ✅ |
| `docs/archive/api-contract-specification.md` | Max | deprecated | 2026-11-26 | ✅ |
| `docs/archive/data-contracts-specification.md` | Max | deprecated | 2026-11-26 | ✅ |
| `docs/archive/data-flow.md` | Max | deprecated | 2026-11-26 | ✅ |
| `docs/archive/index.md` | Sofiia | published | 2027-05-25 | ✅ |
| `docs/design/DEPRECATED.md` | Max | deprecated | 2026-11-26 | ✅ |
| `docs/developer/CONTRIBUTING.md` | Sofiia | published | 2027-02-24 | ✅ |
| `docs/developer/code-style.md` | Max | published | 2027-05-25 | ✅ |
| `docs/developer/handover.md` | Sofiia | published | 2027-02-24 | ✅ |
| `docs/developer/index.md` | Sofiia | published | 2027-02-24 | ✅ |
| `docs/developer/local-setup.md` | Sofiia | published | 2027-02-24 | ✅ |
| `docs/developer/maintenance.md` | Sofiia | published | 2027-02-24 | ✅ |
| `docs/developer/reference.md` | Sofiia | published | 2027-02-24 | ✅ |
| `docs/index.md` | Sofiia | published | 2027-02-24 | ✅ |
| `docs/marketing_kit/DEPRECATED.md` | Max | deprecated | 2026-11-26 | ✅ |

## 6. Матриця вердиктів

| # | Документ | Вердикт | Обґрунтування | Виконано |
|---:|---|---|---|---|
| 1 | README.md (кореневий) | **оновити** | Documentation Decay: архітектура показує модулі Auth/User/Company/OTP (реально auth, identity, catalog, bundle, order); тести «Jest» (реально bun test); бейдж MIT (реально Apache-2.0); немає прайс-листа NBU, lab2-стенду і quality-gates ЛР1–9; немає шляху онбордингу і карти документів | ✅ |
| 2 | SDD — System Design Document | **залишити** | Новий документ паспорта (ЛР10): C4, компоненти, ER, 53 контракти | ✅ |
| 3 | ISD — Infrastructure Specification | **залишити** | Новий документ паспорта (ЛР10): середовища, змінні, CI/CD, RTO/RPO | ✅ |
| 4 | ADR index + ADR-0002…0004 | **залишити** | Кущ рішень; записи не переписуються, лише отримують статус superseded | ✅ |
| 5 | Матриця покриття аудиторій | **залишити** | Перевірка, що паспорт відповідає на питання 4 аудиторій + новачка | ✅ |
| 6 | Регламент підтримки документації | **залишити** | Власники, цикли перегляду, правило «зміна коду = зміна документації» | ✅ |
| 7 | CI: docs-gate.yml | **залишити** | Автоматичне правило «зміна коду = зміна документації» | ✅ |
| 8 | Handover package + Bus Factor | **залишити** | Пакет передачі знань: реєстр документів, онбординг, Bus Factor | ✅ |
| 9 | API Docs: каталог маршрутів (рівень 3) | **залишити** | Рівень 3 піраміди (ЛР11): каталог 54 маршрутів, перенесений із SDD §5 | ✅ |
| 10 | OpenAPI-контракт публічного API (SSOT, рівень 3) | **залишити** | ЛР11: API-first контракт (ADR-0006); 5 операцій, Spectral 0 errors, дрейф перевіряє openapi.contract.spec.ts | ✅ |
| 11 | Developer Docs (рівень 2) | **залишити** | Рівень 2 піраміди (ЛР11): local-setup, CONTRIBUTING, code-style | ✅ |
| 12 | MkDocs: конфігурація сайту бази знань | **залишити** | Сайт Documentation as Code (ЛР11) | ✅ |
| 13 | server/README.md | **видалити** | Dead Documentation: стандартний README з `nest new` (npm, CircleCI, Discord Nest), не описує нашу систему і не має споживача | ✅ |
| 14 | client/README.md | **видалити** | Dead Documentation: шаблон create-next-app (npm/yarn/pnpm, Vercel), не описує наш фронтенд | ✅ |
| 15 | SAD-001 Internal View | **deprecated** | Documentation Decay: описує папку /src/shared (реально /src/common) і модулі billing/user, яких немає; замінюється docs/sdd.md | ✅ |
| 16 | ADR-001 System Style (модульний моноліт) | **залишити** | Запис рішення — історичний документ процесу: рішення (модульний моноліт) досі чинне, тому не переписується «заднім числом»; лише реєструється в індексі docs/architecture/adr/ як ADR-0001 | ✅ |
| 17 | API contract & specification | **deprecated** | Documentation Decay: ендпоінти /api/v1/catalog і /api/v1/auth/login не існують; 5 маршрутів проти 53 у коді; замінюється розділом контрактів docs/sdd.md + Swagger | ✅ |
| 18 | Data contracts specification | **deprecated** | Documentation Decay: сценарій «Billing Module» не існує; модель даних — у Prisma schema та docs/sdd.md | ✅ |
| 19 | Data flow & interaction | **deprecated** | Documentation Decay: сценарій замовлення через «Billing Module»; потоки переносяться в docs/sdd.md | ✅ |
| 20 | Code style guide | **оновити** | Стандарт команди, але розділ тестів застарів: «Unit (Vitest) / E2E (Jest)», а сервер тестується bun test | ✅ |
| 21 | Пояснювальна записка (MVP) | **deprecated** | Документ процесу (знімок на червень 2026): не оновлюється, позначається як історичний, щоб його не сприймали як опис поточної системи | ✅ |
| 22 | Test Summary Report (MVP) | **deprecated** | Документ процесу: 5 сценаріїв і покриття ~20 % на червень; зараз 128 bun-тестів + мутаційні тести ЛР5 | ✅ |
| 23 | OpenAPI / Swagger / Postman snapshot | **deprecated** | Статичний експорт від 2026-05-13 не містить прайс-листа і змін ЛР7–8; джерело істини — runtime Swagger | ✅ |
| 24 | Pull request template | **оновити** | Чекліст вимагає «Vitest / Jest»; немає пункту «зміна коду = зміна документації» | ✅ |
| 25 | CI: complexity-hotspots.yml | **залишити** | Актуальна конфігурація-як-документ; описується в docs/isd.md | ✅ |
| 26 | Lab 2 test stand README | **залишити** | Актуальний; стає описом test-середовища в docs/isd.md | ✅ |
| 27 | Makefile (цілі env-up / prod-up / s3-*) | **оновити** | Виконуваний документ без опису: цілі не пояснені, prod-up не запускає міграції — описати в docs/isd.md | ✅ |
| 28 | CONTRIBUTORS.md | **залишити** | Перелік учасників; джерело для декларації Bus Factor | ✅ |
| 29 | UI-макети (docs/design/*.png) | **deprecated** | Dead Documentation: 25 PNG-експортів без посилань і без дати; клієнт змінювався 54 коміти — UI вже відрізняється | ✅ |
| 30 | Marketing kit (branding, pitch, SWOT) | **deprecated** | Dead Documentation для супроводу: бізнес-матеріали (PDF, відео 2026-06) не стосуються експлуатації системи | ✅ |
| 31 | Повідомлення комітів (Conventional Commits) | **залишити** | Історичний запис процесу; не редагується | ✅ |
| 32 | Трекер задач (GitHub Issues / PR) | **залишити** | Документ процесу; використовується лише як посилання на PR | ✅ |
| 33 | Коментарі та JSDoc у коді | **залишити** | Живуть поруч із кодом і змінюються разом з ним; Lab-коментарі (ЛР5–8) пояснюють рішення | ✅ |
| 34 | Звіти ЛР1–9 (lab1…lab9, .docx) | **залишити** | Документи процесу поза репозиторієм: фіксують стан на дату здачі | ✅ |

## 7. Лог команд Git CLI (перші рядки виводу)

```text
$ git rev-parse --short HEAD
  61713a8
$ git log -1 --format=%cs -- README.md
  2026-11-26
$ git log --oneline -- README.md
  61713a8 docs(ci): documentation pipeline with markdownlint, Spectral, strict build and GitHub Pages
  5f83b26 docs(kb): four-level documentation pyramid, MkDocs Material and Obsidian knowledge base
  … (11 рядків)
$ git log -1 --format=%h -- README.md
  61713a8
$ git log --oneline -- server/src client/src deploy
  b3fb89a docs(api): API-first OpenAPI contract, Spectral, Swagger UI, SDK and contract test
  6ac684c docs(audit): simulate documentation decay, FAIL
  … (90 рядків)
$ git log --oneline 61713a8..HEAD -- server/src client/src deploy
  (порожньо)
$ git grep -l -F README.md -- :!docs/audit :!tools/docs :!README.md
  .github/CODEOWNERS
  .github/workflows/docs.yml
  … (10 рядків)
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=README.md
  (порожньо)
$ git log -1 --format=%cs -- docs/architecture/sdd.md
  2026-11-26
$ git log --oneline -- docs/architecture/sdd.md
  61713a8 docs(ci): documentation pipeline with markdownlint, Spectral, strict build and GitHub Pages
  b3fb89a docs(api): API-first OpenAPI contract, Spectral, Swagger UI, SDK and contract test
  … (3 рядків)
$ git log -1 --format=%h -- docs/architecture/sdd.md
  61713a8
$ git log --oneline -- server/src/modules server/src/core server/src/infrastructure/prisma/schema.prisma
  b3fb89a docs(api): API-first OpenAPI contract, Spectral, Swagger UI, SDK and contract test
  6ac684c docs(audit): simulate documentation decay, FAIL
  … (47 рядків)
$ git log --oneline 61713a8..HEAD -- server/src/modules server/src/core server/src/infrastructure/prisma/schema.prisma
  (порожньо)
$ git grep -l -F docs/architecture/sdd.md -- :!docs/audit :!tools/docs :!docs/architecture/sdd.md
  (порожньо)
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/architecture/sdd.md
  (порожньо)
$ git log -1 --format=%cs -- docs/architecture/isd.md
  2026-11-26
$ git log --oneline -- docs/architecture/isd.md
  61713a8 docs(ci): documentation pipeline with markdownlint, Spectral, strict build and GitHub Pages
  b3fb89a docs(api): API-first OpenAPI contract, Spectral, Swagger UI, SDK and contract test
  … (3 рядків)
$ git log -1 --format=%h -- docs/architecture/isd.md
  61713a8
$ git log --oneline -- deploy .github/workflows Makefile server/Dockerfile.api server/.env.example
  61713a8 docs(ci): documentation pipeline with markdownlint, Spectral, strict build and GitHub Pages
  b3fb89a docs(api): API-first OpenAPI contract, Spectral, Swagger UI, SDK and contract test
  … (23 рядків)
$ git log --oneline 61713a8..HEAD -- deploy .github/workflows Makefile server/Dockerfile.api server/.env.example
  (порожньо)
$ git grep -l -F docs/architecture/isd.md -- :!docs/audit :!tools/docs :!docs/architecture/isd.md
  (порожньо)
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/architecture/isd.md
  (порожньо)
$ git log -1 --format=%cs -- docs/architecture/adr
  2026-11-26
$ git log --oneline -- docs/architecture/adr
  61713a8 docs(ci): documentation pipeline with markdownlint, Spectral, strict build and GitHub Pages
  b3fb89a docs(api): API-first OpenAPI contract, Spectral, Swagger UI, SDK and contract test
  … (4 рядків)
$ git log -1 --format=%h -- docs/architecture/adr
  61713a8
$ git grep -l -F docs/architecture/adr -- :!docs/audit :!tools/docs :!docs/architecture/adr
  .markdownlint-cli2.yaml
  CHANGELOG.md
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/architecture/adr
  fffda63 docs(architecture): deliver design and infrastructure passport
$ git log -1 --format=%cs -- docs/architecture/audience-coverage.md
  2026-11-26
$ git log --oneline -- docs/architecture/audience-coverage.md
  5f83b26 docs(kb): four-level documentation pyramid, MkDocs Material and Obsidian knowledge base
  fffda63 docs(architecture): deliver design and infrastructure passport
$ git log -1 --format=%h -- docs/architecture/audience-coverage.md
  5f83b26
$ git grep -l -F docs/architecture/audience-coverage.md -- :!docs/audit :!tools/docs :!docs/architecture/audience-coverage.md
  (порожньо)
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/architecture/audience-coverage.md
  fffda63 docs(architecture): deliver design and infrastructure passport
$ git log -1 --format=%cs -- docs/developer/maintenance.md
  2026-11-26
$ git log --oneline -- docs/developer/maintenance.md
  61713a8 docs(ci): documentation pipeline with markdownlint, Spectral, strict build and GitHub Pages
  5f83b26 docs(kb): four-level documentation pyramid, MkDocs Material and Obsidian knowledge base
$ git log -1 --format=%h -- docs/developer/maintenance.md
  61713a8
$ git grep -l -F docs/developer/maintenance.md -- :!docs/audit :!tools/docs :!docs/developer/maintenance.md
  (порожньо)
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/developer/maintenance.md
  (порожньо)
$ git log -1 --format=%cs -- .github/workflows/docs-gate.yml
  2026-11-26
$ git log --oneline -- .github/workflows/docs-gate.yml
  bbdc08a docs(maintenance): documentation maintenance regime and docs gate
$ git log -1 --format=%h -- .github/workflows/docs-gate.yml
  bbdc08a
$ git log --oneline -- tools/docs
  61713a8 docs(ci): documentation pipeline with markdownlint, Spectral, strict build and GitHub Pages
  b3fb89a docs(api): API-first OpenAPI contract, Spectral, Swagger UI, SDK and contract test
  … (6 рядків)
$ git log --oneline bbdc08a..HEAD -- tools/docs
  61713a8 docs(ci): documentation pipeline with markdownlint, Spectral, strict build and GitHub Pages
  b3fb89a docs(api): API-first OpenAPI contract, Spectral, Swagger UI, SDK and contract test
  … (4 рядків)
$ git grep -l -F .github/workflows/docs-gate.yml -- :!docs/audit :!tools/docs :!.github/workflows/docs-gate.yml
  docs/architecture/isd.md
  docs/developer/maintenance.md
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=.github/workflows/docs-gate.yml
  bbdc08a docs(maintenance): documentation maintenance regime and docs gate
$ git log -1 --format=%cs -- docs/developer/handover.md
  2026-11-26
$ git log --oneline -- docs/developer/handover.md
  61713a8 docs(ci): documentation pipeline with markdownlint, Spectral, strict build and GitHub Pages
  5f83b26 docs(kb): four-level documentation pyramid, MkDocs Material and Obsidian knowledge base
$ git log -1 --format=%h -- docs/developer/handover.md
  61713a8
$ git grep -l -F docs/developer/handover.md -- :!docs/audit :!tools/docs :!docs/developer/handover.md
  (порожньо)
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/developer/handover.md
  (порожньо)
$ git log -1 --format=%cs -- docs/api/index.md
  2026-11-26
$ git log --oneline -- docs/api/index.md
  61713a8 docs(ci): documentation pipeline with markdownlint, Spectral, strict build and GitHub Pages
  b3fb89a docs(api): API-first OpenAPI contract, Spectral, Swagger UI, SDK and contract test
  … (3 рядків)
$ git log -1 --format=%h -- docs/api/index.md
  61713a8
$ git log --oneline -- server/src/modules server/src/core
  b3fb89a docs(api): API-first OpenAPI contract, Spectral, Swagger UI, SDK and contract test
  6ac684c docs(audit): simulate documentation decay, FAIL
  … (47 рядків)
$ git log --oneline 61713a8..HEAD -- server/src/modules server/src/core
  (порожньо)
$ git grep -l -F docs/api/index.md -- :!docs/audit :!tools/docs :!docs/api/index.md
  .spectral.yaml
  README.md
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/api/index.md
  (порожньо)
$ git log -1 --format=%cs -- docs/api/openapi.yaml
  2026-11-26
$ git log --oneline -- docs/api/openapi.yaml
  b3fb89a docs(api): API-first OpenAPI contract, Spectral, Swagger UI, SDK and contract test
$ git log -1 --format=%h -- docs/api/openapi.yaml
  b3fb89a
$ git log --oneline -- server/src/modules/catalog server/src/core
  b3fb89a docs(api): API-first OpenAPI contract, Spectral, Swagger UI, SDK and contract test
  6ac684c docs(audit): simulate documentation decay, FAIL
  … (39 рядків)
$ git log --oneline b3fb89a..HEAD -- server/src/modules/catalog server/src/core
  (порожньо)
$ git grep -l -F docs/api/openapi.yaml -- :!docs/audit :!tools/docs :!docs/api/openapi.yaml
  .github/workflows/docs.yml
  .spectral.yaml
  … (10 рядків)
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/api/openapi.yaml
  b3fb89a docs(api): API-first OpenAPI contract, Spectral, Swagger UI, SDK and contract test
$ git log -1 --format=%cs -- docs/developer/index.md
  2026-11-26
$ git log --oneline -- docs/developer/index.md
  5f83b26 docs(kb): four-level documentation pyramid, MkDocs Material and Obsidian knowledge base
$ git log -1 --format=%h -- docs/developer/index.md
  5f83b26
$ git grep -l -F docs/developer/index.md -- :!docs/audit :!tools/docs :!docs/developer/index.md
  README.md
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/developer/index.md
  (порожньо)
$ git log -1 --format=%cs -- mkdocs.yml
  2026-11-26
$ git log --oneline -- mkdocs.yml
  b3fb89a docs(api): API-first OpenAPI contract, Spectral, Swagger UI, SDK and contract test
  5f83b26 docs(kb): four-level documentation pyramid, MkDocs Material and Obsidian knowledge base
$ git log -1 --format=%h -- mkdocs.yml
  b3fb89a
$ git log --oneline -- docs
  61713a8 docs(ci): documentation pipeline with markdownlint, Spectral, strict build and GitHub Pages
  b3fb89a docs(api): API-first OpenAPI contract, Spectral, Swagger UI, SDK and contract test
  … (18 рядків)
$ git log --oneline b3fb89a..HEAD -- docs
  61713a8 docs(ci): documentation pipeline with markdownlint, Spectral, strict build and GitHub Pages
$ git grep -l -F mkdocs.yml -- :!docs/audit :!tools/docs :!mkdocs.yml
  .github/CODEOWNERS
  .github/workflows/docs.yml
  … (7 рядків)
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=mkdocs.yml
  5f83b26 docs(kb): four-level documentation pyramid, MkDocs Material and Obsidian knowledge base
$ git log -1 --format=%cs -- docs/archive/SAD-001-internal-view.md
  2026-11-26
$ git log --oneline -- docs/archive/SAD-001-internal-view.md
  5f83b26 docs(kb): four-level documentation pyramid, MkDocs Material and Obsidian knowledge base
$ git log -1 --format=%h -- docs/archive/SAD-001-internal-view.md
  5f83b26
$ git log --oneline -- server/src
  b3fb89a docs(api): API-first OpenAPI contract, Spectral, Swagger UI, SDK and contract test
  6ac684c docs(audit): simulate documentation decay, FAIL
  … (50 рядків)
$ git log --oneline 5f83b26..HEAD -- server/src
  b3fb89a docs(api): API-first OpenAPI contract, Spectral, Swagger UI, SDK and contract test
$ git grep -l -F docs/archive/SAD-001-internal-view.md -- :!docs/audit :!tools/docs :!docs/archive/SAD-001-internal-view.md
  docs/archive/index.md
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/archive/SAD-001-internal-view.md
  (порожньо)
$ git log -1 --format=%cs -- docs/architecture/adr/0001-modular-monolith.md
  2026-11-26
$ git log --oneline -- docs/architecture/adr/0001-modular-monolith.md
  5f83b26 docs(kb): four-level documentation pyramid, MkDocs Material and Obsidian knowledge base
$ git log -1 --format=%h -- docs/architecture/adr/0001-modular-monolith.md
  5f83b26
$ git grep -l -F docs/architecture/adr/0001-modular-monolith.md -- :!docs/audit :!tools/docs :!docs/architecture/adr/0001-modular-monolith.md
  (порожньо)
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/architecture/adr/0001-modular-monolith.md
  (порожньо)
$ git log -1 --format=%cs -- docs/archive/api-contract-specification.md
  2026-11-26
$ git log --oneline -- docs/archive/api-contract-specification.md
  5f83b26 docs(kb): four-level documentation pyramid, MkDocs Material and Obsidian knowledge base
$ git log -1 --format=%h -- docs/archive/api-contract-specification.md
  5f83b26
$ git log --oneline 5f83b26..HEAD -- server/src/modules server/src/core
  b3fb89a docs(api): API-first OpenAPI contract, Spectral, Swagger UI, SDK and contract test
$ git grep -l -F docs/archive/api-contract-specification.md -- :!docs/audit :!tools/docs :!docs/archive/api-contract-specification.md
  docs/archive/index.md
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/archive/api-contract-specification.md
  (порожньо)
$ git log -1 --format=%cs -- docs/archive/data-contracts-specification.md
  2026-11-26
$ git log --oneline -- docs/archive/data-contracts-specification.md
  5f83b26 docs(kb): four-level documentation pyramid, MkDocs Material and Obsidian knowledge base
$ git log -1 --format=%h -- docs/archive/data-contracts-specification.md
  5f83b26
$ git log --oneline -- server/src/modules server/src/infrastructure/prisma
  6ac684c docs(audit): simulate documentation decay, FAIL
  d828e6f refactor(audit): replace inheritance with composition pattern, PASS
  … (41 рядків)
$ git log --oneline 5f83b26..HEAD -- server/src/modules server/src/infrastructure/prisma
  (порожньо)
$ git grep -l -F docs/archive/data-contracts-specification.md -- :!docs/audit :!tools/docs :!docs/archive/data-contracts-specification.md
  docs/archive/index.md
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/archive/data-contracts-specification.md
  (порожньо)
$ git log -1 --format=%cs -- docs/archive/data-flow.md
  2026-11-26
$ git log --oneline -- docs/archive/data-flow.md
  5f83b26 docs(kb): four-level documentation pyramid, MkDocs Material and Obsidian knowledge base
$ git log -1 --format=%h -- docs/archive/data-flow.md
  5f83b26
$ git log --oneline -- server/src/modules
  6ac684c docs(audit): simulate documentation decay, FAIL
  d828e6f refactor(audit): replace inheritance with composition pattern, PASS
  … (39 рядків)
$ git log --oneline 5f83b26..HEAD -- server/src/modules
  (порожньо)
$ git grep -l -F docs/archive/data-flow.md -- :!docs/audit :!tools/docs :!docs/archive/data-flow.md
  docs/archive/index.md
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/archive/data-flow.md
  (порожньо)
$ git log -1 --format=%cs -- docs/developer/code-style.md
  2026-11-26
$ git log --oneline -- docs/developer/code-style.md
  61713a8 docs(ci): documentation pipeline with markdownlint, Spectral, strict build and GitHub Pages
  5f83b26 docs(kb): four-level documentation pyramid, MkDocs Material and Obsidian knowledge base
$ git log -1 --format=%h -- docs/developer/code-style.md
  61713a8
$ git log --oneline -- server/src client/src
  b3fb89a docs(api): API-first OpenAPI contract, Spectral, Swagger UI, SDK and contract test
  6ac684c docs(audit): simulate documentation decay, FAIL
  … (88 рядків)
$ git log --oneline 61713a8..HEAD -- server/src client/src
  (порожньо)
$ git grep -l -F docs/developer/code-style.md -- :!docs/audit :!tools/docs :!docs/developer/code-style.md
  .github/CODEOWNERS
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/developer/code-style.md
  (порожньо)
$ git log -1 --format=%cs -- docs/archive/EXPLANATORY_NOTE.md
  2026-11-26
$ git log --oneline -- docs/archive/EXPLANATORY_NOTE.md
  5f83b26 docs(kb): four-level documentation pyramid, MkDocs Material and Obsidian knowledge base
$ git log -1 --format=%h -- docs/archive/EXPLANATORY_NOTE.md
  5f83b26
$ git log --oneline 5f83b26..HEAD -- server/src client/src
  b3fb89a docs(api): API-first OpenAPI contract, Spectral, Swagger UI, SDK and contract test
$ git grep -l -F docs/archive/EXPLANATORY_NOTE.md -- :!docs/audit :!tools/docs :!docs/archive/EXPLANATORY_NOTE.md
  docs/archive/index.md
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/archive/EXPLANATORY_NOTE.md
  (порожньо)
$ git log -1 --format=%cs -- docs/archive/TEST_SUMMARY.md
  2026-11-26
$ git log --oneline -- docs/archive/TEST_SUMMARY.md
  5f83b26 docs(kb): four-level documentation pyramid, MkDocs Material and Obsidian knowledge base
$ git log -1 --format=%h -- docs/archive/TEST_SUMMARY.md
  5f83b26
$ git log --oneline -- server/test server/src
  b3fb89a docs(api): API-first OpenAPI contract, Spectral, Swagger UI, SDK and contract test
  6ac684c docs(audit): simulate documentation decay, FAIL
  … (51 рядків)
$ git log --oneline 5f83b26..HEAD -- server/test server/src
  b3fb89a docs(api): API-first OpenAPI contract, Spectral, Swagger UI, SDK and contract test
$ git grep -l -F docs/archive/TEST_SUMMARY.md -- :!docs/audit :!tools/docs :!docs/archive/TEST_SUMMARY.md
  docs/archive/index.md
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/archive/TEST_SUMMARY.md
  (порожньо)
$ git log -1 --format=%cs -- server/docs
  2026-11-26
$ git log --oneline -- server/docs
  fffda63 docs(architecture): deliver design and infrastructure passport
  85dda78 feat: remake backend for full DDD Modulith architecture, and remake entities
  … (4 рядків)
$ git log -1 --format=%h -- server/docs
  fffda63
$ git log --oneline fffda63..HEAD -- server/src/modules
  6ac684c docs(audit): simulate documentation decay, FAIL
$ git grep -l -F server/docs -- :!docs/audit :!tools/docs :!server/docs
  docs/archive/api-contract-specification.md
  docs/archive/data-contracts-specification.md
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=server/docs
  (порожньо)
$ git log -1 --format=%cs -- .github/pull_request_template.md
  2026-11-26
$ git log --oneline -- .github/pull_request_template.md
  5f83b26 docs(kb): four-level documentation pyramid, MkDocs Material and Obsidian knowledge base
  fffda63 docs(architecture): deliver design and infrastructure passport
  … (3 рядків)
$ git log -1 --format=%h -- .github/pull_request_template.md
  5f83b26
$ git grep -l -F .github/pull_request_template.md -- :!docs/audit :!tools/docs :!.github/pull_request_template.md
  docs/developer/CONTRIBUTING.md
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=.github/pull_request_template.md
  (порожньо)
$ git log -1 --format=%cs -- .github/workflows/complexity-hotspots.yml
  2026-11-08
$ git log --oneline -- .github/workflows/complexity-hotspots.yml
  91af7f5 ci(quality): cloud complexity scan + git churn hotspot matrix as build artifact
$ git log -1 --format=%h -- .github/workflows/complexity-hotspots.yml
  91af7f5
$ git log --oneline -- tools/metrics
  a6cf40d arch(audit): baseline object-oriented design metrics (CK, Lorenz-Kidd, MOOD)
  91af7f5 ci(quality): cloud complexity scan + git churn hotspot matrix as build artifact
  … (5 рядків)
$ git log --oneline 91af7f5..HEAD -- tools/metrics
  a6cf40d arch(audit): baseline object-oriented design metrics (CK, Lorenz-Kidd, MOOD)
$ git grep -l -F .github/workflows/complexity-hotspots.yml -- :!docs/audit :!tools/docs :!.github/workflows/complexity-hotspots.yml
  docs/architecture/isd.md
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=.github/workflows/complexity-hotspots.yml
  (порожньо)
$ git log -1 --format=%cs -- deploy/lab2/README.md
  2026-11-05
$ git log --oneline -- deploy/lab2/README.md
  6c78e18 perf(k6): 'fault' profile with degraded-mode SLO (p95 < 2 s, errors < 1 %); lab2 README
$ git log -1 --format=%h -- deploy/lab2/README.md
  6c78e18
$ git log --oneline -- deploy/lab2 perf
  b3fb89a docs(api): API-first OpenAPI contract, Spectral, Swagger UI, SDK and contract test
  e75e28f build(metrics): protect measurements from environment noise
  … (5 рядків)
$ git log --oneline 6c78e18..HEAD -- deploy/lab2 perf
  b3fb89a docs(api): API-first OpenAPI contract, Spectral, Swagger UI, SDK and contract test
  e75e28f build(metrics): protect measurements from environment noise
$ git grep -l -F deploy/lab2/README.md -- :!docs/audit :!tools/docs :!deploy/lab2/README.md
  docs/architecture/audience-coverage.md
  docs/architecture/isd.md
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=deploy/lab2/README.md
  (порожньо)
$ git log -1 --format=%cs -- Makefile
  2026-11-26
$ git log --oneline -- Makefile
  fffda63 docs(architecture): deliver design and infrastructure passport
  4d669aa feat: make dashboard, order, and catalog
  … (5 рядків)
$ git log -1 --format=%h -- Makefile
  fffda63
$ git log --oneline -- deploy
  b3fb89a docs(api): API-first OpenAPI contract, Spectral, Swagger UI, SDK and contract test
  6ac684c docs(audit): simulate documentation decay, FAIL
  … (12 рядків)
$ git log --oneline fffda63..HEAD -- deploy
  b3fb89a docs(api): API-first OpenAPI contract, Spectral, Swagger UI, SDK and contract test
  6ac684c docs(audit): simulate documentation decay, FAIL
$ git grep -l -F Makefile -- :!docs/audit :!tools/docs :!Makefile
  docs/architecture/adr/0004-documentation-as-code.md
  docs/architecture/isd.md
  … (5 рядків)
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=Makefile
  bbdc08a docs(maintenance): documentation maintenance regime and docs gate
  fffda63 docs(architecture): deliver design and infrastructure passport
$ git log -1 --format=%cs -- CONTRIBUTORS.md
  2026-06-08
$ git log --oneline -- CONTRIBUTORS.md
  4d669aa feat: make dashboard, order, and catalog
  eb5d706 feat: add Maksym Koka into CONTRIBUTORS.md
  … (10 рядків)
$ git log -1 --format=%h -- CONTRIBUTORS.md
  4d669aa
$ git grep -l -F CONTRIBUTORS.md -- :!docs/audit :!tools/docs :!CONTRIBUTORS.md
  README.md
  docs/architecture/audience-coverage.md
  … (3 рядків)
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=CONTRIBUTORS.md
  (порожньо)
$ git log -1 --format=%cs -- docs/design
  2026-11-26
$ git log --oneline -- docs/design
  5f83b26 docs(kb): four-level documentation pyramid, MkDocs Material and Obsidian knowledge base
  fffda63 docs(architecture): deliver design and infrastructure passport
  … (3 рядків)
$ git log -1 --format=%h -- docs/design
  5f83b26
$ git log --oneline -- client/src
  6718a37 fix(a11y): keyboard-accessible dashboard rows (resolve S1082/S6848, S7723)
  108b847 refactor: reduce Cognitive Complexity of the worst methods (Task 4)
  … (54 рядків)
$ git log --oneline 5f83b26..HEAD -- client/src
  (порожньо)
$ git grep -l -F docs/design -- :!docs/audit :!tools/docs :!docs/design
  .markdownlint-cli2.yaml
  docs/archive/index.md
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/design
  (порожньо)
$ git log -1 --format=%cs -- docs/marketing_kit
  2026-11-26
$ git log --oneline -- docs/marketing_kit
  5f83b26 docs(kb): four-level documentation pyramid, MkDocs Material and Obsidian knowledge base
  fffda63 docs(architecture): deliver design and infrastructure passport
  … (5 рядків)
$ git log -1 --format=%h -- docs/marketing_kit
  5f83b26
$ git grep -l -F docs/marketing_kit -- :!docs/audit :!tools/docs :!docs/marketing_kit
  .markdownlint-cli2.yaml
  docs/archive/index.md
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/marketing_kit
  (порожньо)
$ git log --oneline
  61713a8 docs(ci): documentation pipeline with markdownlint, Spectral, strict build and GitHub Pages
  b3fb89a docs(api): API-first OpenAPI contract, Spectral, Swagger UI, SDK and contract test
  … (156 рядків)
$ git log -1 --format=%cs
  2026-11-26
$ git log --oneline "--since=30 days ago"
  61713a8 docs(ci): documentation pipeline with markdownlint, Spectral, strict build and GitHub Pages
  b3fb89a docs(api): API-first OpenAPI contract, Spectral, Swagger UI, SDK and contract test
  … (34 рядків)
$ git log --oneline --grep=#[0-9]
  91962b8 Merge pull request #24 from Gyp6/dev
  3127dff Merge pull request #23 from Gyp6/dev
  … (21 рядків)
$ git log -1 --format=%cs --grep=#[0-9]
  2026-06-24
$ git log --oneline "--since=30 days ago" --grep=#[0-9]
  (порожньо)
$ git log -1 --format=%cs -- server/src
  2026-11-26
```
