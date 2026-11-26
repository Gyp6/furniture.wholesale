# Documentation Decay Audit — Furniture.Wholesale

> Згенеровано: `node tools/docs/doc-audit.mjs` · HEAD `020056e` · дата аудиту 2026-11-26 · пороги: > 90 днів підозрілий, > 180 днів застарілий, > 20 комітів коду без оновлення документа = дрейф

**Статус: ❌ FAIL — Documentation Decay** · decay 8 · dead 7 · вердиктів не виконано 15 · дрейф 3

## 1. Інвентаризаційний реєстр

| # | Документ | Розташування | Тип | Категорія | Аудиторія | Не покриває | Власник |
|---:|---|---|---|---|---|---|---|
| 1 | README.md (кореневий) | `README.md` | продукт | технічна, експлуатаційна | новачок, розробники, DevOps, бізнес | QA | Sofiia |
| 2 | server/README.md | `server/README.md` | продукт | експлуатаційна | розробники | QA, DevOps, бізнес | Max |
| 3 | client/README.md | `client/README.md` | продукт | експлуатаційна | розробники | QA, DevOps, бізнес | Max |
| 4 | SAD-001 Internal View | `docs/sad/SAD-001-internal-view.md` | продукт | архітектурна | розробники | QA, DevOps, бізнес | Max |
| 5 | ADR-001 System Style (модульний моноліт) | `docs/adr/ADR-001-system-style.md` | процес | архітектурна | розробники, бізнес | QA, DevOps | Max |
| 6 | API contract & specification | `docs/specs/api-contract-&-specification.md` | продукт | технічна | розробники, QA | DevOps, бізнес | Max |
| 7 | Data contracts specification | `docs/specs/data-contracts-specification.md` | продукт | технічна | розробники, QA | DevOps, бізнес | Max |
| 8 | Data flow & interaction | `docs/specs/data-flow.md` | продукт | архітектурна | розробники | QA, DevOps, бізнес | Max |
| 9 | Code style guide | `docs/specs/code-style-guide.md` | процес | технічна | розробники, QA | DevOps, бізнес | Max |
| 10 | Пояснювальна записка (MVP) | `docs/EXPLANATORY_NOTE.md` | процес | архітектурна | бізнес | розробники, QA, DevOps | Max |
| 11 | Test Summary Report (MVP) | `docs/TEST_SUMMARY.md` | процес | технічна | QA, бізнес | розробники, DevOps | Max |
| 12 | OpenAPI / Swagger / Postman snapshot | `server/docs` | продукт | технічна | розробники, QA | DevOps, бізнес | Max |
| 13 | Pull request template | `.github/pull_request_template.md` | процес | експлуатаційна | розробники, QA | DevOps, бізнес | Sofiia |
| 14 | CI: complexity-hotspots.yml | `.github/workflows/complexity-hotspots.yml` | продукт | експлуатаційна | DevOps, розробники | QA, бізнес | Sofiia |
| 15 | Lab 2 test stand README | `deploy/lab2/README.md` | продукт | експлуатаційна | DevOps, QA | розробники, бізнес | Sofiia |
| 16 | Makefile (цілі env-up / prod-up / s3-*) | `Makefile` | продукт | експлуатаційна | DevOps, розробники | QA, бізнес | Max |
| 17 | CONTRIBUTORS.md | `CONTRIBUTORS.md` | процес | експлуатаційна | бізнес | розробники, QA, DevOps | Max |
| 18 | UI-макети (docs/design/*.png) | `docs/design` | продукт | технічна | бізнес, розробники, QA | DevOps | Max |
| 19 | Marketing kit (branding, pitch, SWOT) | `docs/marketing_kit` | процес | технічна | бізнес | розробники, QA, DevOps | Max |
| 20 | Повідомлення комітів (Conventional Commits) | git log | процес | технічна | розробники | QA, DevOps, бізнес | Sofiia |
| 21 | Трекер задач (GitHub Issues / PR) | GitHub PR / #N | процес | технічна | розробники, бізнес | QA, DevOps | Max |
| 22 | Коментарі та JSDoc у коді | `server/src` | продукт | технічна | розробники | QA, DevOps, бізнес | Sofiia |
| 23 | Звіти ЛР1–9 (lab1…lab9, .docx) | поза репозиторієм | процес | технічна, архітектурна | бізнес | розробники, QA, DevOps | Sofiia |

## 2. Метрики актуальності (Git CLI)

| # | Документ | Останнє оновлення | Вік, днів | Клас | Комітів документа | Комітів коду (усього) | Комітів коду після оновлення | Вхідні посилання | Згадки за 30 днів | Свідчення використання | Споживач |
|---:|---|---|---:|---|---:|---:|---:|---:|---:|---|---|
| 1 | README.md (кореневий) | 2026-06-23 | 156 | suspicious | 5 | 88 | **28** | 1 | 0 | головна сторінка репозиторію GitHub; посилання з pull_request_template | так |
| 2 | server/README.md | 2026-04-10 | 230 | stale | 1 | 48 | **47** | 0 | 0 | немає — шаблон NestJS CLI, жодних посилань | **ні** |
| 3 | client/README.md | 2026-04-18 | 222 | stale | 2 | 54 | **51** | 0 | 0 | немає — шаблон create-next-app | **ні** |
| 4 | SAD-001 Internal View | 2026-04-10 | 230 | stale | 1 | 48 | **48** | 0 | 0 | немає посилань з README чи інших документів | **ні** |
| 5 | ADR-001 System Style (модульний моноліт) | 2026-04-10 | 230 | stale | 1 | 48 | **48** | 1 | 0 | посилання з README («Архітектурний стиль») | так |
| 6 | API contract & specification | 2026-04-11 | 229 | stale | 1 | 45 | **44** | 1 | 0 | посилання з README («Гайди та стандарти») | так |
| 7 | Data contracts specification | 2026-04-11 | 229 | stale | 1 | 40 | **39** | 0 | 0 | немає посилань | **ні** |
| 8 | Data flow & interaction | 2026-04-10 | 230 | stale | 1 | 38 | **38** | 1 | 0 | посилання з README («Потік даних») | так |
| 9 | Code style guide | 2026-04-19 | 221 | stale | 3 | 86 | **80** | 1 | 0 | посилання з README і pull_request_template | так |
| 10 | Пояснювальна записка (MVP) | 2026-06-15 | 164 | suspicious | 1 | 86 | **32** | 0 | 0 | немає — навчальна звітність здачі MVP (червень) | **ні** |
| 11 | Test Summary Report (MVP) | 2026-06-15 | 164 | suspicious | 1 | 49 | **21** | 0 | 0 | немає | **ні** |
| 12 | OpenAPI / Swagger / Postman snapshot | 2026-05-20 | 190 | stale | 3 | 38 | **25** | 2 | 0 | немає посилань; актуальна специфікація генерується сервером на /docs/openapi.yaml | так |
| 13 | Pull request template | 2026-04-05 | 235 | stale | 1 | 86 | **86** | 0 | 0 | відкривається автоматично при кожному PR на GitHub | так |
| 14 | CI: complexity-hotspots.yml | 2026-11-08 | 18 | fresh | 1 | 5 | 1 | 0 | 0 | запускається на кожен push / PR (ЛР7), артефакт hotspots | так |
| 15 | Lab 2 test stand README | 2026-11-05 | 21 | fresh | 1 | 4 | 1 | 0 | 0 | використовувався в ЛР2, ЛР5 (k6, стабільність) | так |
| 16 | Makefile (цілі env-up / prod-up / s3-*) | 2026-06-08 | 171 | suspicious | 4 | 10 | 5 | 1 | 0 | викликається з README Quick Start | так |
| 17 | CONTRIBUTORS.md | 2026-06-08 | 171 | suspicious | 10 | — | — | 1 | 0 | посилання з README («Команда розробки») | так |
| 18 | UI-макети (docs/design/*.png) | 2026-06-08 | 171 | suspicious | 1 | 54 | 16 | 0 | 0 | немає посилань; оригінали — у Figma | **ні** |
| 19 | Marketing kit (branding, pitch, SWOT) | 2026-06-23 | 156 | suspicious | 3 | — | — | 1 | 0 | немає споживача в інженерній команді | так |
| 20 | Повідомлення комітів (Conventional Commits) — 101/148 комітів у форматі Conventional Commits | 2026-11-26 | 0 | fresh | 148 | — | — | — | 26 | git log / git blame при кожному розборі змін | так |
| 21 | Трекер задач (GitHub Issues / PR) — 21 комітів з посиланням #N на PR / issue | 2026-06-24 | 155 | suspicious | 21 | — | — | — | 0 | посилання #N у повідомленнях комітів | так |
| 22 | Коментарі та JSDoc у коді — 283 рядків коментарів у 275 файлах server/src | 2026-11-25 | 1 | fresh | — | — | — | — | — | читаються разом з кодом | так |
| 23 | Звіти ЛР1–9 (lab1…lab9, .docx) — поза Git — метрики не знімаються | — | — | n/a | — | — | — | — | — | здаються викладачу; поза Git (.git/info/exclude) | **ні** |

## 3. Діагноз антипатернів

**Documentation Decay** (документ продукту описує вже іншу систему: вік > 180 днів або > 20 комітів коду без оновлення): `README.md`, `server/README.md`, `client/README.md`, `docs/sad/SAD-001-internal-view.md`, `docs/specs/api-contract-&-specification.md`, `docs/specs/data-contracts-specification.md`, `docs/specs/data-flow.md`, `server/docs`.

**Dead Documentation** (документ без споживача): `server/README.md`, `client/README.md`, `docs/sad/SAD-001-internal-view.md`, `docs/specs/data-contracts-specification.md`, `docs/EXPLANATORY_NOTE.md`, `docs/TEST_SUMMARY.md`, `docs/design`.

## 4. Структурний дрейф паспорта

| Перевірка | Аудиторія | Документ | Результат | Деталі |
|---|---|---|---|---|
| SDD-API | розробники, QA | `docs/sdd.md` | ❌ | документа немає — прогалина |
| README-API | новачок, бізнес | `README.md` | ❌ | 2/18 публічних маршрутів описано; бракує: `GET /api/v1`, `GET /api/v1/auth/ok`, `GET /api/v1/bundles/share/{token}`, `GET /api/v1/bundles/supplier`, `GET /api/v1/categories`, `GET /api/v1/categories/{slug}`, `GET /api/v1/company/tax/{taxId}`, `GET /api/v1/db-health` … ще 8 |
| ISD-SERVICES | DevOps | `docs/isd.md` | ❌ | документа немає — прогалина |

## 6. Матриця вердиктів

| # | Документ | Вердикт | Обґрунтування | Виконано |
|---:|---|---|---|---|
| 1 | README.md (кореневий) | **оновити** | Documentation Decay: архітектура показує модулі Auth/User/Company/OTP (реально auth, identity, catalog, bundle, order); тести «Jest» (реально bun test); бейдж MIT (реально Apache-2.0); немає прайс-листа NBU, lab2-стенду і quality-gates ЛР1–9; немає шляху онбордингу і карти документів | ⏳ |
| 2 | server/README.md | **видалити** | Dead Documentation: стандартний README з `nest new` (npm, CircleCI, Discord Nest), не описує нашу систему і не має споживача | ⏳ |
| 3 | client/README.md | **видалити** | Dead Documentation: шаблон create-next-app (npm/yarn/pnpm, Vercel), не описує наш фронтенд | ⏳ |
| 4 | SAD-001 Internal View | **deprecated** | Documentation Decay: описує папку /src/shared (реально /src/common) і модулі billing/user, яких немає; замінюється docs/sdd.md | ⏳ |
| 5 | ADR-001 System Style (модульний моноліт) | **залишити** | Запис рішення — історичний документ процесу: рішення (модульний моноліт) досі чинне, тому не переписується «заднім числом»; лише реєструється в індексі docs/architecture/adr/ як ADR-0001 | ✅ |
| 6 | API contract & specification | **deprecated** | Documentation Decay: ендпоінти /api/v1/catalog і /api/v1/auth/login не існують; 5 маршрутів проти 53 у коді; замінюється розділом контрактів docs/sdd.md + Swagger | ⏳ |
| 7 | Data contracts specification | **deprecated** | Documentation Decay: сценарій «Billing Module» не існує; модель даних — у Prisma schema та docs/sdd.md | ⏳ |
| 8 | Data flow & interaction | **deprecated** | Documentation Decay: сценарій замовлення через «Billing Module»; потоки переносяться в docs/sdd.md | ⏳ |
| 9 | Code style guide | **оновити** | Стандарт команди, але розділ тестів застарів: «Unit (Vitest) / E2E (Jest)», а сервер тестується bun test | ⏳ |
| 10 | Пояснювальна записка (MVP) | **deprecated** | Документ процесу (знімок на червень 2026): не оновлюється, позначається як історичний, щоб його не сприймали як опис поточної системи | ⏳ |
| 11 | Test Summary Report (MVP) | **deprecated** | Документ процесу: 5 сценаріїв і покриття ~20 % на червень; зараз 128 bun-тестів + мутаційні тести ЛР5 | ⏳ |
| 12 | OpenAPI / Swagger / Postman snapshot | **deprecated** | Статичний експорт від 2026-05-13 не містить прайс-листа і змін ЛР7–8; джерело істини — runtime Swagger | ⏳ |
| 13 | Pull request template | **оновити** | Чекліст вимагає «Vitest / Jest»; немає пункту «зміна коду = зміна документації» | ⏳ |
| 14 | CI: complexity-hotspots.yml | **залишити** | Актуальна конфігурація-як-документ; описується в docs/isd.md | ✅ |
| 15 | Lab 2 test stand README | **залишити** | Актуальний; стає описом test-середовища в docs/isd.md | ✅ |
| 16 | Makefile (цілі env-up / prod-up / s3-*) | **оновити** | Виконуваний документ без опису: цілі не пояснені, prod-up не запускає міграції — описати в docs/isd.md | ⏳ |
| 17 | CONTRIBUTORS.md | **залишити** | Перелік учасників; джерело для декларації Bus Factor | ✅ |
| 18 | UI-макети (docs/design/*.png) | **deprecated** | Dead Documentation: 25 PNG-експортів без посилань і без дати; клієнт змінювався 54 коміти — UI вже відрізняється | ⏳ |
| 19 | Marketing kit (branding, pitch, SWOT) | **deprecated** | Dead Documentation для супроводу: бізнес-матеріали (PDF, відео 2026-06) не стосуються експлуатації системи | ⏳ |
| 20 | Повідомлення комітів (Conventional Commits) | **залишити** | Історичний запис процесу; не редагується | ✅ |
| 21 | Трекер задач (GitHub Issues / PR) | **залишити** | Документ процесу; використовується лише як посилання на PR | ✅ |
| 22 | Коментарі та JSDoc у коді | **залишити** | Живуть поруч із кодом і змінюються разом з ним; Lab-коментарі (ЛР5–8) пояснюють рішення | ✅ |
| 23 | Звіти ЛР1–9 (lab1…lab9, .docx) | **залишити** | Документи процесу поза репозиторієм: фіксують стан на дату здачі | ✅ |

## 7. Лог команд Git CLI (перші рядки виводу)

```
$ git rev-parse --short HEAD
  020056e
$ git log -1 --format=%cs -- README.md
  2026-06-23
$ git log --oneline -- README.md
  0fb5921 docs: update README.md
  197d790 docs: update README.md
  … (5 рядків)
$ git log -1 --format=%h -- README.md
  0fb5921
$ git log --oneline -- server/src client/src deploy
  d828e6f refactor(audit): replace inheritance with composition pattern, PASS
  4e89068 arch(audit): capture inheritance fragility crash, FAIL
  … (88 рядків)
$ git log --oneline 0fb5921..HEAD -- server/src client/src deploy
  d828e6f refactor(audit): replace inheritance with composition pattern, PASS
  4e89068 arch(audit): capture inheritance fragility crash, FAIL
  … (28 рядків)
$ git grep -l -F README.md -- :!docs/audit :!tools/docs :!README.md
  server/.dockerignore
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=README.md
  (порожньо)
$ git log -1 --format=%cs -- server/README.md
  2026-04-10
$ git log --oneline -- server/README.md
  ba8d544 config: Create base of both project
$ git log -1 --format=%h -- server/README.md
  ba8d544
$ git log --oneline -- server/src
  d828e6f refactor(audit): replace inheritance with composition pattern, PASS
  4e89068 arch(audit): capture inheritance fragility crash, FAIL
  … (48 рядків)
$ git log --oneline ba8d544..HEAD -- server/src
  d828e6f refactor(audit): replace inheritance with composition pattern, PASS
  4e89068 arch(audit): capture inheritance fragility crash, FAIL
  … (47 рядків)
$ git grep -l -F server/README.md -- :!docs/audit :!tools/docs :!server/README.md
  (порожньо)
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=server/README.md
  (порожньо)
$ git log -1 --format=%cs -- client/README.md
  2026-04-18
$ git log --oneline -- client/README.md
  ab0b359 feat: Add all base models to DB, start to adding CASL ABAC
  ba8d544 config: Create base of both project
$ git log -1 --format=%h -- client/README.md
  ab0b359
$ git log --oneline -- client/src
  6718a37 fix(a11y): keyboard-accessible dashboard rows (resolve S1082/S6848, S7723)
  108b847 refactor: reduce Cognitive Complexity of the worst methods (Task 4)
  … (54 рядків)
$ git log --oneline ab0b359..HEAD -- client/src
  6718a37 fix(a11y): keyboard-accessible dashboard rows (resolve S1082/S6848, S7723)
  108b847 refactor: reduce Cognitive Complexity of the worst methods (Task 4)
  … (51 рядків)
$ git grep -l -F client/README.md -- :!docs/audit :!tools/docs :!client/README.md
  (порожньо)
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=client/README.md
  (порожньо)
$ git log -1 --format=%cs -- docs/sad/SAD-001-internal-view.md
  2026-04-10
$ git log --oneline -- docs/sad/SAD-001-internal-view.md
  65199d0 docs: Add ADR, SAD and data-flow documentations
$ git log -1 --format=%h -- docs/sad/SAD-001-internal-view.md
  65199d0
$ git log --oneline 65199d0..HEAD -- server/src
  d828e6f refactor(audit): replace inheritance with composition pattern, PASS
  4e89068 arch(audit): capture inheritance fragility crash, FAIL
  … (48 рядків)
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
$ git grep -l -F docs/adr/ADR-001-system-style.md -- :!docs/audit :!tools/docs :!docs/adr/ADR-001-system-style.md
  README.md
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/adr/ADR-001-system-style.md
  (порожньо)
$ git log -1 --format=%cs -- docs/specs/api-contract-&-specification.md
  2026-04-11
$ git log --oneline -- docs/specs/api-contract-&-specification.md
  2307da5 docs: Add API Contracts & Specification
$ git log -1 --format=%h -- docs/specs/api-contract-&-specification.md
  2307da5
$ git log --oneline -- server/src/modules server/src/core
  d828e6f refactor(audit): replace inheritance with composition pattern, PASS
  4e89068 arch(audit): capture inheritance fragility crash, FAIL
  … (45 рядків)
$ git log --oneline 2307da5..HEAD -- server/src/modules server/src/core
  d828e6f refactor(audit): replace inheritance with composition pattern, PASS
  4e89068 arch(audit): capture inheritance fragility crash, FAIL
  … (44 рядків)
$ git grep -l -F docs/specs/api-contract-&-specification.md -- :!docs/audit :!tools/docs :!docs/specs/api-contract-&-specification.md
  README.md
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/specs/api-contract-&-specification.md
  (порожньо)
$ git log -1 --format=%cs -- docs/specs/data-contracts-specification.md
  2026-04-11
$ git log --oneline -- docs/specs/data-contracts-specification.md
  2307da5 docs: Add API Contracts & Specification
$ git log -1 --format=%h -- docs/specs/data-contracts-specification.md
  2307da5
$ git log --oneline -- server/src/modules server/src/infrastructure/prisma
  d828e6f refactor(audit): replace inheritance with composition pattern, PASS
  4e89068 arch(audit): capture inheritance fragility crash, FAIL
  … (40 рядків)
$ git log --oneline 2307da5..HEAD -- server/src/modules server/src/infrastructure/prisma
  d828e6f refactor(audit): replace inheritance with composition pattern, PASS
  4e89068 arch(audit): capture inheritance fragility crash, FAIL
  … (39 рядків)
$ git grep -l -F docs/specs/data-contracts-specification.md -- :!docs/audit :!tools/docs :!docs/specs/data-contracts-specification.md
  (порожньо)
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/specs/data-contracts-specification.md
  (порожньо)
$ git log -1 --format=%cs -- docs/specs/data-flow.md
  2026-04-10
$ git log --oneline -- docs/specs/data-flow.md
  65199d0 docs: Add ADR, SAD and data-flow documentations
$ git log -1 --format=%h -- docs/specs/data-flow.md
  65199d0
$ git log --oneline -- server/src/modules
  d828e6f refactor(audit): replace inheritance with composition pattern, PASS
  4e89068 arch(audit): capture inheritance fragility crash, FAIL
  … (38 рядків)
$ git log --oneline 65199d0..HEAD -- server/src/modules
  d828e6f refactor(audit): replace inheritance with composition pattern, PASS
  4e89068 arch(audit): capture inheritance fragility crash, FAIL
  … (38 рядків)
$ git grep -l -F docs/specs/data-flow.md -- :!docs/audit :!tools/docs :!docs/specs/data-flow.md
  README.md
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/specs/data-flow.md
  (порожньо)
$ git log -1 --format=%cs -- docs/specs/code-style-guide.md
  2026-04-19
$ git log --oneline -- docs/specs/code-style-guide.md
  9ce591e feat: Add regitration and mail verification for Retailer
  ab0b359 feat: Add all base models to DB, start to adding CASL ABAC
  … (3 рядків)
$ git log -1 --format=%h -- docs/specs/code-style-guide.md
  9ce591e
$ git log --oneline -- server/src client/src
  d828e6f refactor(audit): replace inheritance with composition pattern, PASS
  4e89068 arch(audit): capture inheritance fragility crash, FAIL
  … (86 рядків)
$ git log --oneline 9ce591e..HEAD -- server/src client/src
  d828e6f refactor(audit): replace inheritance with composition pattern, PASS
  4e89068 arch(audit): capture inheritance fragility crash, FAIL
  … (80 рядків)
$ git grep -l -F docs/specs/code-style-guide.md -- :!docs/audit :!tools/docs :!docs/specs/code-style-guide.md
  README.md
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/specs/code-style-guide.md
  (порожньо)
$ git log -1 --format=%cs -- docs/EXPLANATORY_NOTE.md
  2026-06-15
$ git log --oneline -- docs/EXPLANATORY_NOTE.md
  f5d34f9 feat: update docs
$ git log -1 --format=%h -- docs/EXPLANATORY_NOTE.md
  f5d34f9
$ git log --oneline f5d34f9..HEAD -- server/src client/src
  d828e6f refactor(audit): replace inheritance with composition pattern, PASS
  4e89068 arch(audit): capture inheritance fragility crash, FAIL
  … (32 рядків)
$ git grep -l -F docs/EXPLANATORY_NOTE.md -- :!docs/audit :!tools/docs :!docs/EXPLANATORY_NOTE.md
  (порожньо)
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/EXPLANATORY_NOTE.md
  (порожньо)
$ git log -1 --format=%cs -- docs/TEST_SUMMARY.md
  2026-06-15
$ git log --oneline -- docs/TEST_SUMMARY.md
  f5d34f9 feat: update docs
$ git log -1 --format=%h -- docs/TEST_SUMMARY.md
  f5d34f9
$ git log --oneline -- server/test server/src
  d828e6f refactor(audit): replace inheritance with composition pattern, PASS
  4e89068 arch(audit): capture inheritance fragility crash, FAIL
  … (49 рядків)
$ git log --oneline f5d34f9..HEAD -- server/test server/src
  d828e6f refactor(audit): replace inheritance with composition pattern, PASS
  4e89068 arch(audit): capture inheritance fragility crash, FAIL
  … (21 рядків)
$ git grep -l -F docs/TEST_SUMMARY.md -- :!docs/audit :!tools/docs :!docs/TEST_SUMMARY.md
  (порожньо)
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/TEST_SUMMARY.md
  (порожньо)
$ git log -1 --format=%cs -- server/docs
  2026-05-20
$ git log --oneline -- server/docs
  85dda78 feat: remake backend for full DDD Modulith architecture, and remake entities
  91bb140 feat: fix authClient
  … (3 рядків)
$ git log -1 --format=%h -- server/docs
  85dda78
$ git log --oneline 85dda78..HEAD -- server/src/modules
  d828e6f refactor(audit): replace inheritance with composition pattern, PASS
  4e89068 arch(audit): capture inheritance fragility crash, FAIL
  … (25 рядків)
$ git grep -l -F server/docs -- :!docs/audit :!tools/docs :!server/docs
  docs/specs/api-contract-&-specification.md
  docs/specs/data-contracts-specification.md
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=server/docs
  (порожньо)
$ git log -1 --format=%cs -- .github/pull_request_template.md
  2026-04-05
$ git log --oneline -- .github/pull_request_template.md
  57ae558 docs: Add pull request template
$ git log -1 --format=%h -- .github/pull_request_template.md
  57ae558
$ git log --oneline 57ae558..HEAD -- server/src client/src
  d828e6f refactor(audit): replace inheritance with composition pattern, PASS
  4e89068 arch(audit): capture inheritance fragility crash, FAIL
  … (86 рядків)
$ git grep -l -F .github/pull_request_template.md -- :!docs/audit :!tools/docs :!.github/pull_request_template.md
  (порожньо)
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
  (порожньо)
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
  (порожньо)
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=deploy/lab2/README.md
  (порожньо)
$ git log -1 --format=%cs -- Makefile
  2026-06-08
$ git log --oneline -- Makefile
  4d669aa feat: make dashboard, order, and catalog
  e0c8946 feat: change model
  … (4 рядків)
$ git log -1 --format=%h -- Makefile
  4d669aa
$ git log --oneline -- deploy
  e75e28f build(metrics): protect measurements from environment noise
  6c78e18 perf(k6): 'fault' profile with degraded-mode SLO (p95 < 2 s, errors < 1 %); lab2 README
  … (10 рядків)
$ git log --oneline 4d669aa..HEAD -- deploy
  e75e28f build(metrics): protect measurements from environment noise
  6c78e18 perf(k6): 'fault' profile with degraded-mode SLO (p95 < 2 s, errors < 1 %); lab2 README
  … (5 рядків)
$ git grep -l -F Makefile -- :!docs/audit :!tools/docs :!Makefile
  README.md
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=Makefile
  (порожньо)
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
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=CONTRIBUTORS.md
  (порожньо)
$ git log -1 --format=%cs -- docs/design
  2026-06-08
$ git log --oneline -- docs/design
  4d669aa feat: make dashboard, order, and catalog
$ git log -1 --format=%h -- docs/design
  4d669aa
$ git log --oneline 4d669aa..HEAD -- client/src
  6718a37 fix(a11y): keyboard-accessible dashboard rows (resolve S1082/S6848, S7723)
  108b847 refactor: reduce Cognitive Complexity of the worst methods (Task 4)
  … (16 рядків)
$ git grep -l -F docs/design -- :!docs/audit :!tools/docs :!docs/design
  (порожньо)
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/design
  (порожньо)
$ git log -1 --format=%cs -- docs/marketing_kit
  2026-06-23
$ git log --oneline -- docs/marketing_kit
  8c62870 feat: add marketing_kit
  0cc5957 feat: add marketing_kit
  … (3 рядків)
$ git log -1 --format=%h -- docs/marketing_kit
  8c62870
$ git grep -l -F docs/marketing_kit -- :!docs/audit :!tools/docs :!docs/marketing_kit
  README.md
$ git log --oneline "--since=30 days ago" --fixed-strings --grep=docs/marketing_kit
  (порожньо)
$ git log --oneline
  020056e docs(audit): documentation inventory register and Git currency audit
  25ac653 docs(economics): SonarQube Cloud SQALE snapshot and financial quality ledger, PASS
  … (148 рядків)
$ git log -1 --format=%cs
  2026-11-26
$ git log --oneline "--since=30 days ago"
  020056e docs(audit): documentation inventory register and Git currency audit
  25ac653 docs(economics): SonarQube Cloud SQALE snapshot and financial quality ledger, PASS
  … (26 рядків)
$ git log --oneline --grep=#[0-9]
  91962b8 Merge pull request #24 from Gyp6/dev
  3127dff Merge pull request #23 from Gyp6/dev
  … (21 рядків)
$ git log -1 --format=%cs --grep=#[0-9]
  2026-06-24
$ git log --oneline "--since=30 days ago" --grep=#[0-9]
  (порожньо)
$ git log -1 --format=%cs -- server/src
  2026-11-25
```
