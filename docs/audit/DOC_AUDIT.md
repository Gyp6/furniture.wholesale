# Documentation Decay Audit — Furniture.Wholesale

> Згенеровано: `node tools/docs/doc-audit.mjs` · HEAD `523f086` · дата аудиту 2026-11-26 · пороги: > 90 днів підозрілий, > 180 днів застарілий, > 20 комітів коду без оновлення документа = дрейф

**Статус: ✅ PASS — документація актуальна** · decay 0 · dead 0 · вердиктів не виконано 0 · дрейф 0

## 1. Інвентаризаційний реєстр

| # | Документ | Розташування | Тип | Категорія | Аудиторія | Не покриває | Власник |
|---:|---|---|---|---|---|---|---|
| 1 | README.md (кореневий) | `README.md` | продукт | технічна, експлуатаційна | новачок, розробники, DevOps, бізнес | QA | Sofiia |
| 2 | SDD — System Design Document | `docs/sdd.md` | продукт | архітектурна, технічна | розробники, QA | DevOps | Sofiia |
| 3 | ISD — Infrastructure Specification | `docs/isd.md` | продукт | експлуатаційна | DevOps, QA | бізнес | Sofiia |
| 4 | ADR index + ADR-0002…0004 | `docs/architecture/adr` | процес | архітектурна | розробники, бізнес | QA, DevOps | Sofiia |
| 5 | Матриця покриття аудиторій | `docs/architecture/audience-coverage.md` | продукт | архітектурна | розробники, QA, DevOps, бізнес |  | Sofiia |
| 6 | Регламент підтримки документації | `docs/maintenance.md` | продукт | експлуатаційна | розробники, QA, DevOps, бізнес |  | Sofiia |
| 7 | CI: docs-gate.yml | `.github/workflows/docs-gate.yml` | продукт | експлуатаційна | DevOps, розробники | бізнес | Sofiia |
| 8 | Handover package + Bus Factor | `docs/handover.md` | продукт | експлуатаційна | новачок, розробники, DevOps, бізнес |  | Sofiia |
| 9 | server/README.md | `server/README.md` | продукт | експлуатаційна | розробники | QA, DevOps, бізнес | Max |
| 10 | client/README.md | `client/README.md` | продукт | експлуатаційна | розробники | QA, DevOps, бізнес | Max |
| 11 | SAD-001 Internal View | `docs/sad/SAD-001-internal-view.md` | продукт | архітектурна | розробники | QA, DevOps, бізнес | Max |
| 12 | ADR-001 System Style (модульний моноліт) | `docs/adr/ADR-001-system-style.md` | процес | архітектурна | розробники, бізнес | QA, DevOps | Max |
| 13 | API contract & specification | `docs/specs/api-contract-&-specification.md` | продукт | технічна | розробники, QA | DevOps, бізнес | Max |
| 14 | Data contracts specification | `docs/specs/data-contracts-specification.md` | продукт | технічна | розробники, QA | DevOps, бізнес | Max |
| 15 | Data flow & interaction | `docs/specs/data-flow.md` | продукт | архітектурна | розробники | QA, DevOps, бізнес | Max |
| 16 | Code style guide | `docs/specs/code-style-guide.md` | процес | технічна | розробники, QA | DevOps, бізнес | Max |
| 17 | Пояснювальна записка (MVP) | `docs/EXPLANATORY_NOTE.md` | процес | архітектурна | бізнес | розробники, QA, DevOps | Max |
| 18 | Test Summary Report (MVP) | `docs/TEST_SUMMARY.md` | процес | технічна | QA, бізнес | розробники, DevOps | Max |
| 19 | OpenAPI / Swagger / Postman snapshot | `server/docs` | продукт | технічна | розробники, QA | DevOps, бізнес | Max |
| 20 | Pull request template | `.github/pull_request_template.md` | процес | експлуатаційна | розробники, QA | DevOps, бізнес | Sofiia |
| 21 | CI: complexity-hotspots.yml | `.github/workflows/complexity-hotspots.yml` | продукт | експлуатаційна | DevOps, розробники | QA, бізнес | Sofiia |
| 22 | Lab 2 test stand README | `deploy/lab2/README.md` | продукт | експлуатаційна | DevOps, QA | розробники, бізнес | Sofiia |
| 23 | Makefile (цілі env-up / prod-up / s3-*) | `Makefile` | продукт | експлуатаційна | DevOps, розробники | QA, бізнес | Max |
| 24 | CONTRIBUTORS.md | `CONTRIBUTORS.md` | процес | експлуатаційна | бізнес | розробники, QA, DevOps | Max |
| 25 | UI-макети (docs/design/*.png) | `docs/design` | продукт | технічна | бізнес, розробники, QA | DevOps | Max |
| 26 | Marketing kit (branding, pitch, SWOT) | `docs/marketing_kit` | процес | технічна | бізнес | розробники, QA, DevOps | Max |
| 27 | Повідомлення комітів (Conventional Commits) | git log | процес | технічна | розробники | QA, DevOps, бізнес | Sofiia |
| 28 | Трекер задач (GitHub Issues / PR) | GitHub PR / #N | процес | технічна | розробники, бізнес | QA, DevOps | Max |
| 29 | Коментарі та JSDoc у коді | `server/src` | продукт | технічна | розробники | QA, DevOps, бізнес | Sofiia |
| 30 | Звіти ЛР1–9 (lab1…lab9, .docx) | поза репозиторієм | процес | технічна, архітектурна | бізнес | розробники, QA, DevOps | Sofiia |

## 2. Метрики актуальності (Git CLI)

| # | Документ | Останнє оновлення | Вік, днів | Клас | Комітів документа | Комітів коду (усього) | Комітів коду після оновлення | Вхідні посилання | Згадки за 30 днів | Свідчення використання | Споживач |
|---:|---|---|---:|---|---:|---:|---:|---:|---:|---|---|
| 1 | README.md (кореневий) | 2026-11-26 | 0 | fresh | 9 | 89 | 0 | 9 | 0 | головна сторінка репозиторію GitHub; посилання з pull_request_template | так |
| 2 | SDD — System Design Document | 2026-11-26 | 0 | fresh | 2 | 46 | 0 | 12 | 3 | посилання з README («Карта документації»), ISD, ADR | так |
| 3 | ISD — Infrastructure Specification | 2026-11-26 | 0 | fresh | 4 | 21 | 0 | 9 | 3 | посилання з README і SDD | так |
| 4 | ADR index + ADR-0002…0004 | 2026-11-26 | 0 | fresh | 1 | — | — | 5 | 1 | посилання з README і SDD | так |
| 5 | Матриця покриття аудиторій | 2026-11-26 | 0 | fresh | 1 | — | — | 1 | 1 | ЛР10, перевірка паспорта | так |
| 6 | Регламент підтримки документації | 2026-11-26 | 0 | fresh | 3 | — | — | 7 | 2 | посилання з README, PR template, CI docs-gate | так |
| 7 | CI: docs-gate.yml | 2026-11-26 | 0 | fresh | 1 | 3 | 1 | 2 | 1 | запускається на кожен push / PR | так |
| 8 | Handover package + Bus Factor | 2026-11-26 | 0 | fresh | 1 | — | — | 3 | 1 | посилання з README («Карта документації»), ISD | так |
| 9 | server/README.md | — | — | видалено | — | — | — | — | — | немає — шаблон NestJS CLI, жодних посилань | **ні** |
| 10 | client/README.md | — | — | видалено | — | — | — | — | — | немає — шаблон create-next-app | **ні** |
| 11 | SAD-001 Internal View | 2026-11-26 | 0 | fresh | 2 | 49 | 1 | 0 | 0 | немає посилань з README чи інших документів | **ні** |
| 12 | ADR-001 System Style (модульний моноліт) | 2026-04-10 | 230 | stale | 1 | 49 | **49** | 1 | 0 | посилання з README («Архітектурний стиль») | так |
| 13 | API contract & specification | 2026-11-26 | 0 | fresh | 2 | 46 | 1 | 1 | 0 | посилання з README («Гайди та стандарти») | так |
| 14 | Data contracts specification | 2026-11-26 | 0 | fresh | 2 | 41 | 1 | 0 | 0 | немає посилань | **ні** |
| 15 | Data flow & interaction | 2026-11-26 | 0 | fresh | 2 | 39 | 1 | 0 | 0 | посилання з README («Потік даних») | так |
| 16 | Code style guide | 2026-11-26 | 0 | fresh | 4 | 87 | 1 | 2 | 0 | посилання з README і pull_request_template | так |
| 17 | Пояснювальна записка (MVP) | 2026-11-26 | 0 | fresh | 2 | 87 | 1 | 0 | 0 | немає — навчальна звітність здачі MVP (червень) | **ні** |
| 18 | Test Summary Report (MVP) | 2026-11-26 | 0 | fresh | 2 | 50 | 1 | 0 | 0 | немає | **ні** |
| 19 | OpenAPI / Swagger / Postman snapshot | 2026-11-26 | 0 | fresh | 4 | 39 | 1 | 3 | 0 | немає посилань; актуальна специфікація генерується сервером на /docs/openapi.yaml | так |
| 20 | Pull request template | 2026-11-26 | 0 | fresh | 2 | 87 | 1 | 1 | 0 | відкривається автоматично при кожному PR на GitHub | так |
| 21 | CI: complexity-hotspots.yml | 2026-11-08 | 18 | fresh | 1 | 5 | 1 | 1 | 0 | запускається на кожен push / PR (ЛР7), артефакт hotspots | так |
| 22 | Lab 2 test stand README | 2026-11-05 | 21 | fresh | 1 | 4 | 1 | 4 | 0 | використовувався в ЛР2, ЛР5 (k6, стабільність) | так |
| 23 | Makefile (цілі env-up / prod-up / s3-*) | 2026-11-26 | 0 | fresh | 5 | 11 | 1 | 5 | 2 | викликається з README Quick Start | так |
| 24 | CONTRIBUTORS.md | 2026-06-08 | 171 | suspicious | 10 | — | — | 2 | 0 | посилання з README («Команда розробки») | так |
| 25 | UI-макети (docs/design/*.png) | 2026-11-26 | 0 | fresh | 2 | 54 | 0 | 1 | 0 | немає посилань; оригінали — у Figma | так |
| 26 | Marketing kit (branding, pitch, SWOT) | 2026-11-26 | 0 | fresh | 4 | — | — | 2 | 0 | немає споживача в інженерній команді | так |
| 27 | Повідомлення комітів (Conventional Commits) — 106/153 комітів у форматі Conventional Commits | 2026-11-26 | 0 | fresh | 153 | — | — | — | 31 | git log / git blame при кожному розборі змін | так |
| 28 | Трекер задач (GitHub Issues / PR) — 21 комітів з посиланням #N на PR / issue | 2026-06-24 | 155 | suspicious | 21 | — | — | — | 0 | посилання #N у повідомленнях комітів | так |
| 29 | Коментарі та JSDoc у коді — 288 рядків коментарів у 276 файлах server/src | 2026-11-26 | 0 | fresh | — | — | — | — | — | читаються разом з кодом | так |
| 30 | Звіти ЛР1–9 (lab1…lab9, .docx) — поза Git — метрики не знімаються | — | — | n/a | — | — | — | — | — | здаються викладачу; поза Git (.git/info/exclude) | **ні** |

## 3. Діагноз антипатернів

**Documentation Decay** (документ продукту описує вже іншу систему: вік > 180 днів або > 20 комітів коду без оновлення): немає.

**Dead Documentation** (документ без споживача): немає.

## 4. Структурний дрейф паспорта

| Перевірка | Аудиторія | Документ | Результат | Деталі |
|---|---|---|---|---|
| SDD-API | розробники, QA | `docs/sdd.md` | ✅ | 54/54 маршрутів у контрактах |
| README-API | новачок, бізнес | `README.md` | ✅ | 19/19 публічних маршрутів описано |
| ISD-PROD | DevOps | `docs/isd.md` | ✅ | 6/6 production-сервісів у таблиці §2.1 |
| ISD-SERVICES | DevOps | `docs/isd.md` | ✅ | 9/9 сервісів compose описано |
| ISD-ORDER | DevOps | `docs/isd.md` | ✅ | фактичний порядок: postgres → migrate → redis → localstack → backend → frontend; в ISD: postgres → migrate → redis → localstack → backend → frontend |
| REGIME | усі | `docs/maintenance.md` | ✅ | 10/10 документів у межах циклу перегляду |

## 5. Регламент перегляду

| Документ | Власник | Цикл, днів | Останній перегляд | Наступний | Останні зміни | Стан |
|---|---|---:|---|---|---|---|
| `README.md` | Sofiia | 90 | 2026-11-26 | 2027-02-24 | 2026-11-26 | ✅ |
| `docs/sdd.md` | Sofiia | 180 | 2026-11-26 | 2027-05-25 | 2026-11-26 | ✅ |
| `docs/isd.md` | Sofiia | 90 | 2026-11-26 | 2027-02-24 | 2026-11-26 | ✅ |
| `docs/architecture/adr/README.md` | Sofiia | 180 | 2026-11-26 | 2027-05-25 | 2026-11-26 | ✅ |
| `docs/architecture/audience-coverage.md` | Sofiia | 180 | 2026-11-26 | 2027-05-25 | 2026-11-26 | ✅ |
| `docs/maintenance.md` | Sofiia | 90 | 2026-11-26 | 2027-02-24 | 2026-11-26 | ✅ |
| `docs/specs/code-style-guide.md` | Max | 180 | 2026-11-26 | 2027-05-25 | 2026-11-26 | ✅ |
| `deploy/lab2/README.md` | Sofiia | 90 | 2026-11-26 | 2027-02-24 | 2026-11-05 | ✅ |
| `.github/pull_request_template.md` | Sofiia | 90 | 2026-11-26 | 2027-02-24 | 2026-11-26 | ✅ |
| `docs/handover.md` | Sofiia | 90 | 2026-11-26 | 2027-02-24 | 2026-11-26 | ✅ |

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
| 9 | server/README.md | **видалити** | Dead Documentation: стандартний README з `nest new` (npm, CircleCI, Discord Nest), не описує нашу систему і не має споживача | ✅ |
| 10 | client/README.md | **видалити** | Dead Documentation: шаблон create-next-app (npm/yarn/pnpm, Vercel), не описує наш фронтенд | ✅ |
| 11 | SAD-001 Internal View | **deprecated** | Documentation Decay: описує папку /src/shared (реально /src/common) і модулі billing/user, яких немає; замінюється docs/sdd.md | ✅ |
| 12 | ADR-001 System Style (модульний моноліт) | **залишити** | Запис рішення — історичний документ процесу: рішення (модульний моноліт) досі чинне, тому не переписується «заднім числом»; лише реєструється в індексі docs/architecture/adr/ як ADR-0001 | ✅ |
| 13 | API contract & specification | **deprecated** | Documentation Decay: ендпоінти /api/v1/catalog і /api/v1/auth/login не існують; 5 маршрутів проти 53 у коді; замінюється розділом контрактів docs/sdd.md + Swagger | ✅ |
| 14 | Data contracts specification | **deprecated** | Documentation Decay: сценарій «Billing Module» не існує; модель даних — у Prisma schema та docs/sdd.md | ✅ |
| 15 | Data flow & interaction | **deprecated** | Documentation Decay: сценарій замовлення через «Billing Module»; потоки переносяться в docs/sdd.md | ✅ |
| 16 | Code style guide | **оновити** | Стандарт команди, але розділ тестів застарів: «Unit (Vitest) / E2E (Jest)», а сервер тестується bun test | ✅ |
| 17 | Пояснювальна записка (MVP) | **deprecated** | Документ процесу (знімок на червень 2026): не оновлюється, позначається як історичний, щоб його не сприймали як опис поточної системи | ✅ |
| 18 | Test Summary Report (MVP) | **deprecated** | Документ процесу: 5 сценаріїв і покриття ~20 % на червень; зараз 128 bun-тестів + мутаційні тести ЛР5 | ✅ |
| 19 | OpenAPI / Swagger / Postman snapshot | **deprecated** | Статичний експорт від 2026-05-13 не містить прайс-листа і змін ЛР7–8; джерело істини — runtime Swagger | ✅ |
| 20 | Pull request template | **оновити** | Чекліст вимагає «Vitest / Jest»; немає пункту «зміна коду = зміна документації» | ✅ |
| 21 | CI: complexity-hotspots.yml | **залишити** | Актуальна конфігурація-як-документ; описується в docs/isd.md | ✅ |
| 22 | Lab 2 test stand README | **залишити** | Актуальний; стає описом test-середовища в docs/isd.md | ✅ |
| 23 | Makefile (цілі env-up / prod-up / s3-*) | **оновити** | Виконуваний документ без опису: цілі не пояснені, prod-up не запускає міграції — описати в docs/isd.md | ✅ |
| 24 | CONTRIBUTORS.md | **залишити** | Перелік учасників; джерело для декларації Bus Factor | ✅ |
| 25 | UI-макети (docs/design/*.png) | **deprecated** | Dead Documentation: 25 PNG-експортів без посилань і без дати; клієнт змінювався 54 коміти — UI вже відрізняється | ✅ |
| 26 | Marketing kit (branding, pitch, SWOT) | **deprecated** | Dead Documentation для супроводу: бізнес-матеріали (PDF, відео 2026-06) не стосуються експлуатації системи | ✅ |
| 27 | Повідомлення комітів (Conventional Commits) | **залишити** | Історичний запис процесу; не редагується | ✅ |
| 28 | Трекер задач (GitHub Issues / PR) | **залишити** | Документ процесу; використовується лише як посилання на PR | ✅ |
| 29 | Коментарі та JSDoc у коді | **залишити** | Живуть поруч із кодом і змінюються разом з ним; Lab-коментарі (ЛР5–8) пояснюють рішення | ✅ |
| 30 | Звіти ЛР1–9 (lab1…lab9, .docx) | **залишити** | Документи процесу поза репозиторієм: фіксують стан на дату здачі | ✅ |

## 7. Лог команд Git CLI (перші рядки виводу)

```
$ git rev-parse --short HEAD
  523f086
$ git log -1 --format=%cs -- README.md
  2026-11-26
$ git log --oneline -- README.md
  523f086 docs(handover): knowledge transfer package and bus factor declaration
  7c52cf0 docs(maintenance): restore documentation currency, PASS
  … (9 рядків)
$ git log -1 --format=%h -- README.md
  523f086
$ git log --oneline -- server/src client/src deploy
  6ac684c docs(audit): simulate documentation decay, FAIL
  d828e6f refactor(audit): replace inheritance with composition pattern, PASS
  … (89 рядків)
$ git log --oneline 523f086..HEAD -- server/src client/src deploy
  (порожньо)
$ git grep -l -F README.md -- :!docs/audit :!tools/docs :!README.md
  .github/pull_request_template.md
  docs/EXPLANATORY_NOTE.md
  … (9 рядків)
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=README.md
  (порожньо)
$ git log -1 --format=%cs -- docs/sdd.md
  2026-11-26
$ git log --oneline -- docs/sdd.md
  7c52cf0 docs(maintenance): restore documentation currency, PASS
  fffda63 docs(architecture): deliver design and infrastructure passport
$ git log -1 --format=%h -- docs/sdd.md
  7c52cf0
$ git log --oneline -- server/src/modules server/src/core server/src/infrastructure/prisma/schema.prisma
  6ac684c docs(audit): simulate documentation decay, FAIL
  d828e6f refactor(audit): replace inheritance with composition pattern, PASS
  … (46 рядків)
$ git log --oneline 7c52cf0..HEAD -- server/src/modules server/src/core server/src/infrastructure/prisma/schema.prisma
  (порожньо)
$ git grep -l -F docs/sdd.md -- :!docs/audit :!tools/docs :!docs/sdd.md
  .github/pull_request_template.md
  README.md
  … (12 рядків)
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/sdd.md
  7c52cf0 docs(maintenance): restore documentation currency, PASS
  6ac684c docs(audit): simulate documentation decay, FAIL
  … (3 рядків)
$ git log -1 --format=%cs -- docs/isd.md
  2026-11-26
$ git log --oneline -- docs/isd.md
  523f086 docs(handover): knowledge transfer package and bus factor declaration
  7c52cf0 docs(maintenance): restore documentation currency, PASS
  … (4 рядків)
$ git log -1 --format=%h -- docs/isd.md
  523f086
$ git log --oneline -- deploy .github/workflows Makefile server/Dockerfile.api server/.env.example
  6ac684c docs(audit): simulate documentation decay, FAIL
  bbdc08a docs(maintenance): documentation maintenance regime and docs gate
  … (21 рядків)
$ git log --oneline 523f086..HEAD -- deploy .github/workflows Makefile server/Dockerfile.api server/.env.example
  (порожньо)
$ git grep -l -F docs/isd.md -- :!docs/audit :!tools/docs :!docs/isd.md
  .github/pull_request_template.md
  Makefile
  … (9 рядків)
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/isd.md
  7c52cf0 docs(maintenance): restore documentation currency, PASS
  6ac684c docs(audit): simulate documentation decay, FAIL
  … (3 рядків)
$ git log -1 --format=%cs -- docs/architecture/adr
  2026-11-26
$ git log --oneline -- docs/architecture/adr
  fffda63 docs(architecture): deliver design and infrastructure passport
$ git log -1 --format=%h -- docs/architecture/adr
  fffda63
$ git grep -l -F docs/architecture/adr -- :!docs/audit :!tools/docs :!docs/architecture/adr
  .github/pull_request_template.md
  README.md
  … (5 рядків)
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/architecture/adr
  fffda63 docs(architecture): deliver design and infrastructure passport
$ git log -1 --format=%cs -- docs/architecture/audience-coverage.md
  2026-11-26
$ git log --oneline -- docs/architecture/audience-coverage.md
  fffda63 docs(architecture): deliver design and infrastructure passport
$ git log -1 --format=%h -- docs/architecture/audience-coverage.md
  fffda63
$ git grep -l -F docs/architecture/audience-coverage.md -- :!docs/audit :!tools/docs :!docs/architecture/audience-coverage.md
  docs/maintenance.md
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/architecture/audience-coverage.md
  fffda63 docs(architecture): deliver design and infrastructure passport
$ git log -1 --format=%cs -- docs/maintenance.md
  2026-11-26
$ git log --oneline -- docs/maintenance.md
  523f086 docs(handover): knowledge transfer package and bus factor declaration
  7c52cf0 docs(maintenance): restore documentation currency, PASS
  … (3 рядків)
$ git log -1 --format=%h -- docs/maintenance.md
  523f086
$ git grep -l -F docs/maintenance.md -- :!docs/audit :!tools/docs :!docs/maintenance.md
  README.md
  docs/architecture/adr/0004-documentation-as-code.md
  … (7 рядків)
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/maintenance.md
  7c52cf0 docs(maintenance): restore documentation currency, PASS
  bbdc08a docs(maintenance): documentation maintenance regime and docs gate
$ git log -1 --format=%cs -- .github/workflows/docs-gate.yml
  2026-11-26
$ git log --oneline -- .github/workflows/docs-gate.yml
  bbdc08a docs(maintenance): documentation maintenance regime and docs gate
$ git log -1 --format=%h -- .github/workflows/docs-gate.yml
  bbdc08a
$ git log --oneline -- tools/docs
  523f086 docs(handover): knowledge transfer package and bus factor declaration
  bbdc08a docs(maintenance): documentation maintenance regime and docs gate
  … (3 рядків)
$ git log --oneline bbdc08a..HEAD -- tools/docs
  523f086 docs(handover): knowledge transfer package and bus factor declaration
$ git grep -l -F .github/workflows/docs-gate.yml -- :!docs/audit :!tools/docs :!.github/workflows/docs-gate.yml
  docs/isd.md
  docs/maintenance.md
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=.github/workflows/docs-gate.yml
  bbdc08a docs(maintenance): documentation maintenance regime and docs gate
$ git log -1 --format=%cs -- docs/handover.md
  2026-11-26
$ git log --oneline -- docs/handover.md
  523f086 docs(handover): knowledge transfer package and bus factor declaration
$ git log -1 --format=%h -- docs/handover.md
  523f086
$ git grep -l -F docs/handover.md -- :!docs/audit :!tools/docs :!docs/handover.md
  README.md
  docs/architecture/adr/0004-documentation-as-code.md
  … (3 рядків)
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/handover.md
  523f086 docs(handover): knowledge transfer package and bus factor declaration
$ git log -1 --format=%cs -- docs/sad/SAD-001-internal-view.md
  2026-11-26
$ git log --oneline -- docs/sad/SAD-001-internal-view.md
  fffda63 docs(architecture): deliver design and infrastructure passport
  65199d0 docs: Add ADR, SAD and data-flow documentations
$ git log -1 --format=%h -- docs/sad/SAD-001-internal-view.md
  fffda63
$ git log --oneline -- server/src
  6ac684c docs(audit): simulate documentation decay, FAIL
  d828e6f refactor(audit): replace inheritance with composition pattern, PASS
  … (49 рядків)
$ git log --oneline fffda63..HEAD -- server/src
  6ac684c docs(audit): simulate documentation decay, FAIL
$ git grep -l -F docs/sad/SAD-001-internal-view.md -- :!docs/audit :!tools/docs :!docs/sad/SAD-001-internal-view.md
  (порожньо)
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/sad/SAD-001-internal-view.md
  (порожньо)
$ git log -1 --format=%cs -- docs/adr/ADR-001-system-style.md
  2026-04-10
$ git log --oneline -- docs/adr/ADR-001-system-style.md
  65199d0 docs: Add ADR, SAD and data-flow documentations
$ git log -1 --format=%h -- docs/adr/ADR-001-system-style.md
  65199d0
$ git log --oneline 65199d0..HEAD -- server/src
  6ac684c docs(audit): simulate documentation decay, FAIL
  d828e6f refactor(audit): replace inheritance with composition pattern, PASS
  … (49 рядків)
$ git grep -l -F docs/adr/ADR-001-system-style.md -- :!docs/audit :!tools/docs :!docs/adr/ADR-001-system-style.md
  README.md
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/adr/ADR-001-system-style.md
  (порожньо)
$ git log -1 --format=%cs -- docs/specs/api-contract-&-specification.md
  2026-11-26
$ git log --oneline -- docs/specs/api-contract-&-specification.md
  fffda63 docs(architecture): deliver design and infrastructure passport
  2307da5 docs: Add API Contracts & Specification
$ git log -1 --format=%h -- docs/specs/api-contract-&-specification.md
  fffda63
$ git log --oneline -- server/src/modules server/src/core
  6ac684c docs(audit): simulate documentation decay, FAIL
  d828e6f refactor(audit): replace inheritance with composition pattern, PASS
  … (46 рядків)
$ git log --oneline fffda63..HEAD -- server/src/modules server/src/core
  6ac684c docs(audit): simulate documentation decay, FAIL
$ git grep -l -F docs/specs/api-contract-&-specification.md -- :!docs/audit :!tools/docs :!docs/specs/api-contract-&-specification.md
  README.md
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/specs/api-contract-&-specification.md
  (порожньо)
$ git log -1 --format=%cs -- docs/specs/data-contracts-specification.md
  2026-11-26
$ git log --oneline -- docs/specs/data-contracts-specification.md
  fffda63 docs(architecture): deliver design and infrastructure passport
  2307da5 docs: Add API Contracts & Specification
$ git log -1 --format=%h -- docs/specs/data-contracts-specification.md
  fffda63
$ git log --oneline -- server/src/modules server/src/infrastructure/prisma
  6ac684c docs(audit): simulate documentation decay, FAIL
  d828e6f refactor(audit): replace inheritance with composition pattern, PASS
  … (41 рядків)
$ git log --oneline fffda63..HEAD -- server/src/modules server/src/infrastructure/prisma
  6ac684c docs(audit): simulate documentation decay, FAIL
$ git grep -l -F docs/specs/data-contracts-specification.md -- :!docs/audit :!tools/docs :!docs/specs/data-contracts-specification.md
  (порожньо)
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/specs/data-contracts-specification.md
  (порожньо)
$ git log -1 --format=%cs -- docs/specs/data-flow.md
  2026-11-26
$ git log --oneline -- docs/specs/data-flow.md
  fffda63 docs(architecture): deliver design and infrastructure passport
  65199d0 docs: Add ADR, SAD and data-flow documentations
$ git log -1 --format=%h -- docs/specs/data-flow.md
  fffda63
$ git log --oneline -- server/src/modules
  6ac684c docs(audit): simulate documentation decay, FAIL
  d828e6f refactor(audit): replace inheritance with composition pattern, PASS
  … (39 рядків)
$ git log --oneline fffda63..HEAD -- server/src/modules
  6ac684c docs(audit): simulate documentation decay, FAIL
$ git grep -l -F docs/specs/data-flow.md -- :!docs/audit :!tools/docs :!docs/specs/data-flow.md
  (порожньо)
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/specs/data-flow.md
  (порожньо)
$ git log -1 --format=%cs -- docs/specs/code-style-guide.md
  2026-11-26
$ git log --oneline -- docs/specs/code-style-guide.md
  fffda63 docs(architecture): deliver design and infrastructure passport
  9ce591e feat: Add regitration and mail verification for Retailer
  … (4 рядків)
$ git log -1 --format=%h -- docs/specs/code-style-guide.md
  fffda63
$ git log --oneline -- server/src client/src
  6ac684c docs(audit): simulate documentation decay, FAIL
  d828e6f refactor(audit): replace inheritance with composition pattern, PASS
  … (87 рядків)
$ git log --oneline fffda63..HEAD -- server/src client/src
  6ac684c docs(audit): simulate documentation decay, FAIL
$ git grep -l -F docs/specs/code-style-guide.md -- :!docs/audit :!tools/docs :!docs/specs/code-style-guide.md
  README.md
  docs/maintenance.md
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/specs/code-style-guide.md
  (порожньо)
$ git log -1 --format=%cs -- docs/EXPLANATORY_NOTE.md
  2026-11-26
$ git log --oneline -- docs/EXPLANATORY_NOTE.md
  fffda63 docs(architecture): deliver design and infrastructure passport
  f5d34f9 feat: update docs
$ git log -1 --format=%h -- docs/EXPLANATORY_NOTE.md
  fffda63
$ git grep -l -F docs/EXPLANATORY_NOTE.md -- :!docs/audit :!tools/docs :!docs/EXPLANATORY_NOTE.md
  (порожньо)
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/EXPLANATORY_NOTE.md
  (порожньо)
$ git log -1 --format=%cs -- docs/TEST_SUMMARY.md
  2026-11-26
$ git log --oneline -- docs/TEST_SUMMARY.md
  fffda63 docs(architecture): deliver design and infrastructure passport
  f5d34f9 feat: update docs
$ git log -1 --format=%h -- docs/TEST_SUMMARY.md
  fffda63
$ git log --oneline -- server/test server/src
  6ac684c docs(audit): simulate documentation decay, FAIL
  d828e6f refactor(audit): replace inheritance with composition pattern, PASS
  … (50 рядків)
$ git log --oneline fffda63..HEAD -- server/test server/src
  6ac684c docs(audit): simulate documentation decay, FAIL
$ git grep -l -F docs/TEST_SUMMARY.md -- :!docs/audit :!tools/docs :!docs/TEST_SUMMARY.md
  (порожньо)
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/TEST_SUMMARY.md
  (порожньо)
$ git log -1 --format=%cs -- server/docs
  2026-11-26
$ git log --oneline -- server/docs
  fffda63 docs(architecture): deliver design and infrastructure passport
  85dda78 feat: remake backend for full DDD Modulith architecture, and remake entities
  … (4 рядків)
$ git log -1 --format=%h -- server/docs
  fffda63
$ git grep -l -F server/docs -- :!docs/audit :!tools/docs :!server/docs
  docs/handover.md
  docs/specs/api-contract-&-specification.md
  … (3 рядків)
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=server/docs
  (порожньо)
$ git log -1 --format=%cs -- .github/pull_request_template.md
  2026-11-26
$ git log --oneline -- .github/pull_request_template.md
  fffda63 docs(architecture): deliver design and infrastructure passport
  57ae558 docs: Add pull request template
$ git log -1 --format=%h -- .github/pull_request_template.md
  fffda63
$ git grep -l -F .github/pull_request_template.md -- :!docs/audit :!tools/docs :!.github/pull_request_template.md
  docs/maintenance.md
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
  docs/isd.md
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=.github/workflows/complexity-hotspots.yml
  (порожньо)
$ git log -1 --format=%cs -- deploy/lab2/README.md
  2026-11-05
$ git log --oneline -- deploy/lab2/README.md
  6c78e18 perf(k6): 'fault' profile with degraded-mode SLO (p95 < 2 s, errors < 1 %); lab2 README
$ git log -1 --format=%h -- deploy/lab2/README.md
  6c78e18
$ git log --oneline -- deploy/lab2 perf
  e75e28f build(metrics): protect measurements from environment noise
  6c78e18 perf(k6): 'fault' profile with degraded-mode SLO (p95 < 2 s, errors < 1 %); lab2 README
  … (4 рядків)
$ git log --oneline 6c78e18..HEAD -- deploy/lab2 perf
  e75e28f build(metrics): protect measurements from environment noise
$ git grep -l -F deploy/lab2/README.md -- :!docs/audit :!tools/docs :!deploy/lab2/README.md
  docs/architecture/audience-coverage.md
  docs/handover.md
  … (4 рядків)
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
  6ac684c docs(audit): simulate documentation decay, FAIL
  e75e28f build(metrics): protect measurements from environment noise
  … (11 рядків)
$ git log --oneline fffda63..HEAD -- deploy
  6ac684c docs(audit): simulate documentation decay, FAIL
$ git grep -l -F Makefile -- :!docs/audit :!tools/docs :!Makefile
  README.md
  docs/architecture/adr/0004-documentation-as-code.md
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
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=CONTRIBUTORS.md
  (порожньо)
$ git log -1 --format=%cs -- docs/design
  2026-11-26
$ git log --oneline -- docs/design
  fffda63 docs(architecture): deliver design and infrastructure passport
  4d669aa feat: make dashboard, order, and catalog
$ git log -1 --format=%h -- docs/design
  fffda63
$ git log --oneline -- client/src
  6718a37 fix(a11y): keyboard-accessible dashboard rows (resolve S1082/S6848, S7723)
  108b847 refactor: reduce Cognitive Complexity of the worst methods (Task 4)
  … (54 рядків)
$ git log --oneline fffda63..HEAD -- client/src
  (порожньо)
$ git grep -l -F docs/design -- :!docs/audit :!tools/docs :!docs/design
  docs/handover.md
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/design
  (порожньо)
$ git log -1 --format=%cs -- docs/marketing_kit
  2026-11-26
$ git log --oneline -- docs/marketing_kit
  fffda63 docs(architecture): deliver design and infrastructure passport
  8c62870 feat: add marketing_kit
  … (4 рядків)
$ git log -1 --format=%h -- docs/marketing_kit
  fffda63
$ git grep -l -F docs/marketing_kit -- :!docs/audit :!tools/docs :!docs/marketing_kit
  README.md
  docs/handover.md
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/marketing_kit
  (порожньо)
$ git log --oneline
  523f086 docs(handover): knowledge transfer package and bus factor declaration
  7c52cf0 docs(maintenance): restore documentation currency, PASS
  … (153 рядків)
$ git log -1 --format=%cs
  2026-11-26
$ git log --oneline "--since=30 days ago"
  523f086 docs(handover): knowledge transfer package and bus factor declaration
  7c52cf0 docs(maintenance): restore documentation currency, PASS
  … (31 рядків)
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
$ git log -1 --format=%cs -- docs/architecture/adr/README.md
  2026-11-26
```
