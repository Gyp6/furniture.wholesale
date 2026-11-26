<!-- doc-owner: Sofiia (co-owner: Max) · category: operational · review-cycle: 90 days · see docs/maintenance.md -->
# Handover Package — передача Furniture.Wholesale команді супроводу

> Мінімальний пакет, з яким нова команда може прийняти систему: що читати, як запустити, хто що знає і де ризик втрати знань.
> Перевірка актуальності: `bun run docs:audit` (документи), `bun run docs:gate` (зміна коду = зміна документації), `bun run docs:bus-factor` (знання людей).

## 1. Реєстр документів паспорта

| Документ | Що відповідає | Власник | Цикл | Останній перегляд | Актуальність |
|---|---|---|---|---|---|
| [README.md](../README.md) | що робить система, швидкий старт, онбординг, публічне API | Sofiia | 90 днів | 2026-11-26 | ✅ 19/19 публічних маршрутів |
| [docs/sdd.md](sdd.md) | C4 (контейнери, компоненти прайс-листа), модулі, ER-модель, 54 API-контракти | Sofiia, Max | 180 днів | 2026-11-26 | ✅ 54/54 маршрутів |
| [docs/isd.md](isd.md) | dev / test / production, змінні, CI/CD, Quality Gates, моніторинг, RTO / RPO | Sofiia, Max | 90 днів | 2026-11-26 | ✅ 6/6 production-сервісів, порядок запуску збігається |
| [docs/architecture/adr/](architecture/adr/README.md) | чому моноліт, PostgreSQL + Prisma, інтеграція з НБУ, docs-as-code | Sofiia | 180 днів | 2026-11-26 | ✅ 4 записи, Accepted |
| [docs/maintenance.md](maintenance.md) | власники, цикли, правило «зміна коду = зміна документації», журнал переглядів | Sofiia | 90 днів | 2026-11-26 | ✅ 0 прострочених |
| [docs/audit/DOC_AUDIT.md](audit/DOC_AUDIT.md) | реєстр усіх носіїв знань, метрики Git, вердикти | Sofiia | при кожному аудиті | 2026-11-26 | ✅ decay 0, dead 0, дрейф 0 |
| `deploy/lab2/README.md` | тестовий стенд: k6, fake НБУ, fault injection | Sofiia | 90 днів | 2026-11-26 | ✅ |
| Swagger `/docs/swagger` | DTO і схеми відповідей (генерується сервером) | Max | — | runtime | ✅ завжди з коду |

Застарілі документи з банером **DEPRECATED** (`docs/sad/`, `docs/specs/api-contract…`, `data-contracts…`, `data-flow`, `EXPLANATORY_NOTE`, `TEST_SUMMARY`, `server/docs/`, `docs/design/`, `docs/marketing_kit/`) у передачу не входять.

## 2. Онбординг нового розробника: від README до локального запуску

1. **Доступи (день 0).** Отримати від власника доступ до GitHub-репозиторію `Gyp6/furniture.wholesale` і локальні значення `server/.env` (OAuth, Resend). Встановити Node 24, Bun 1.3, Docker, Git.
2. **Прочитати (30 хв).** README → «Карта документації» → [SDD §1–3](sdd.md) (модулі і з ким вони взаємодіють) → [ISD §1–3](isd.md) (середовища і змінні).
3. **Запустити (15 хв).** README → «Швидкий старт за 5 хвилин»: `bun install` → `.env` з шаблонів → `make env-up && make s3-setup && make s3-cors` → `bunx prisma db push && bunx prisma db seed` → `bun run dev` у `server/` і `client/`. Перевірка: `GET http://localhost:4200/api/v1/health` і вхід під `supplier@gyp6.sale`.
4. **Переконатися, що все зелене.** `cd server && bun test` (130 тестів), `bun run docs:audit` → `STATUS: PASS`.
5. **Перша зміна.** Гілка → зміна → оновлення SDD / ISD / README за правилом [maintenance.md](maintenance.md) → PR (чекліст у шаблоні) → CI `Docs Gate` і `Complexity & Hotspots` зелені.

## 3. Хто що знає (контакти супроводу)

| Людина | Git-ідентичності | Зона знань |
|---|---|---|
| Max (Hrushko Maksym) | `Yanbellq`, `Yanbellq \| Max` | backend-ядро: auth, identity, bundle, infrastructure; production VPS, SSH, S3 (rclone), секрети `env/*.env` |
| Sofiia (Stepanyatova Sophia) | `SSophiaStep` | web-клієнт, catalog / price list / FX, order (ЛР8), CI, ворота якості ЛР1–10, документація |
| Ivan (Buriak Ivan) | `Vabu000` | QA (1 коміт) |
| Mariia (Hutsuliak), Maksym (Koka) | `MariiaHutsuliak`, `Maksik` | PM, DBA (по 1 коміту) |

## 4. Декларація Bus Factor

Метод — `node tools/docs/bus-factor.mjs`: частка комітів автора в компоненті з `git log`; **bus factor** — найменша кількість людей, які разом зробили > 50 % комітів. Знімок на 2026-11-26:

| Компонент | Комітів | Авторів | Bus factor | Головний носій знань | Частка | Ризик |
|---|---:|---:|---:|---|---:|---|
| auth (Better Auth, CASL) | 19 | 2 | **1** | Max | 95 % | 🔴 HIGH |
| identity (users, companies, OTP) | 9 | 2 | **1** | Max | 89 % | 🔴 HIGH |
| bundle | 6 | 2 | **1** | Max | 83 % | 🔴 HIGH |
| infrastructure (prisma, redis, s3, mail) | 19 | 2 | **1** | Max | 89 % | 🔴 HIGH |
| quality tooling (metrics, hooks, economics, docs) | 10 | 1 | **1** | Sofiia | 100 % | 🔴 HIGH |
| deployment (compose, Dockerfiles, Makefile) | 15 | 2 | **1** | Max | 60 % | 🟡 MEDIUM |
| web client (Next.js) | 59 | 2 | **1** | Sofiia | 53 % | 🟡 MEDIUM |
| documentation (README, docs/) | 18+ | 2 | **1** | Max → Sofiia | ~60 % | 🟡 MEDIUM |
| catalog + price list (FX) | 22 | 3 | 2 | Sofiia, Max | 50 % | 🟢 LOW |
| order | 10 | 3 | 2 | Sofiia, Max | 50 % | 🟢 LOW |

**Темні зони (знання є лише в голові однієї людини і ніде не записані):**
- доступ і конфігурація production VPS (SSH-ключ, reverse proxy, `env/.env.api`, `env/.env.web`) — лише Max;
- ручний бекап PostgreSQL на VPS ([ISD §6](isd.md#6-моніторинг-і-резервне-копіювання)) — лише Max, без перевіреного відновлення;
- налаштування Better Auth / Google OAuth (callback URL, ключі) — лише Max;
- метрики якості ЛР1–9 (Lizard, Stryker, k6, CK, economics) — лише Sofiia.

**План усунення single points of knowledge:**

| № | Дія | Компонент | Відповідальні | Строк | Критерій готовності |
|---|---|---|---|---|---|
| 1 | Парне володіння: наступні 3 зміни в auth / identity — у парі, рев'ю робить Sofiia | auth, identity | Max + Sofiia | 30 днів | bus factor auth ≥ 2 |
| 2 | Записати «темну зону» VPS: runbook розгортання і відкату в ISD §5, секрети — у спільному менеджері паролів | deployment | Max | 14 днів | Sofiia самостійно робить `make prod-up` |
| 3 | Автоматизувати `pg_dump` (cron) і провести тестове відновлення за процедурою ISD §6 | infrastructure | Max, Sofiia | 14 днів | виміряний RTO ≤ 4 год |
| 4 | Рев'ю Max для змін у `tools/` + 30-хв демо воріт якості | quality tooling | Sofiia → Max | 30 днів | Max запускає `docs:gate`, `metrics:ck`, `economics:ledger` |
| 5 | Кожен PR у bundle / infrastructure — з рев'ю другої людини (CODEOWNERS) | bundle, infrastructure | обидва | постійно | 0 злиттів без рев'ю |

## 5. Вердикт: «Always Ready to Handover»?

**Документація — так.** Паспорт повний і актуальний: аудит `PASS` (decay 0, dead 0, структурний дрейф 0), матриця аудиторій закрита 15 / 15, правило «зміна коду = зміна документації» перевіряється CI, у кожного документа є власник і цикл перегляду. Новачок проходить шлях від README до запущеної системи за 5 кроків.

**Знання людей — ще ні.** 8 з 10 компонентів мають bus factor 1, а production-доступ і бекапи — темна зона однієї людини. Тому поточний стан — **«Ready to Handover with conditions»**: передача можлива, якщо до неї виконано пункти 2 і 3 плану (runbook VPS і перевірене відновлення БД). Після пунктів 1–5 система переходить у стан «Always Ready to Handover».
