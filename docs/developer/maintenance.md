---
title: "Регламент підтримки документації"
owner: Sofiia
status: published
review_date: 2027-02-24
tags: [developer, ops]
---

# Регламент підтримки документації

> Документація — не разовий артефакт, а об'єкт супроводу: у кожного документа є власник, статус і дата наступного перегляду. Застаріла документація небезпечніша за відсутню, бо створює ілюзію розуміння системи.

## 1. Головне правило

**Зміна коду = зміна документації** (docs-or-don't-merge). Жодне злиття в основну гілку не проходить без оновлення зачеплених документів:

| Що змінилося | Що оновити | Хто перевіряє |
|---|---|---|
| контролер, маршрут, DTO, модуль, `schema.prisma` | [[sdd]] (компонент, C4) і [каталог маршрутів API](../api/index.md) | власник SDD (CODEOWNERS) |
| публічна поведінка API: новий ендпоінт, формат відповіді | `docs/api/openapi.yaml` + `CHANGELOG.md` | власник API |
| `deploy/**`, `Dockerfile*`, `.github/workflows/**`, `Makefile`, `.env.example` | [[isd]] (топологія, порядок запуску, змінні, CI/CD) | власник ISD |
| нове архітектурне рішення | новий ADR у [кущі рішень](../architecture/adr/index.md); старий — статус `Superseded` | архітектор |
| будь-яка сторінка бази знань | `review_date` у її front matter, якщо зміст переглянуто | автор зміни |

Перевіряється автоматично — повний чек-лист Definition of Done у [[CONTRIBUTING]]:

- **CI:** `.github/workflows/docs.yml` (markdownlint, Spectral, аудит `review_date`, `mkdocs build --strict`, публікація GitHub Pages) і `.github/workflows/docs-gate.yml` (зміна коду без документів);
- **локально:** `bun run docs:gate`, `bun run docs:audit`, `bun run docs:review`;
- **рев'ю:** `.github/CODEOWNERS` — зміна `docs/` не зливається без схвалення власника.

## 2. Паспорт документа (front matter)

Власник і цикл перегляду живуть **лише** у front matter самої сторінки — це єдине джерело істини, окремої таблиці власників немає:

```yaml
---
title: ISD — Infrastructure Specification
owner: Sofiia            # відповідальний за актуальність
status: published        # draft | in-review | published | deprecated
review_date: 2027-02-24  # дата наступного обов'язкового перегляду
tags: [architecture, ops]
replaced_by: ../architecture/sdd.md   # лише для status: deprecated
---
```

**Цикли** (пороги аудиту ЛР10): експлуатаційні сторінки — не рідше ніж раз на **90 днів**, архітектурні — раз на **180 днів**. Записи ADR не переглядаються по суті — вони фіксують рішення в часі; переглядається лише, чи не настав час нового ADR.

**Зведення власників і прострочених переглядів** будує `node tools/docs/review-audit.mjs` на кожному прогоні CI. Сторінка з минулим `review_date` потрапляє в перелік прострочених; сторінка без паспорта зупиняє збірку.

## 3. Деприкація

Застарілі сторінки **не видаляються**: отримують `status: deprecated`, поле `replaced_by` і банер з посиланням на актуальний документ. Перенесені сторінки мають переспрямування зі старої адреси (`redirect_maps` у `mkdocs.yml`). Список — у [[archive/index|архіві]].

## 4. Журнал переглядів

| Дата | Документи | Хто | Причина |
|---|---|---|---|
| 2026-11-26 | усі документи паспорта | Sofiia | створення паспорта і регламенту (ЛР10) |
| 2026-11-26 | `README.md`, `docs/sdd.md`, `docs/isd.md` | Sofiia | відновлення після краш-тесту: новий ендпоінт `GET /api/v1/products/price-list/export` (`PriceListExportService`) і новий порядок запуску production (`migrate`) |
| 2026-11-26 | `docs/handover.md`, `README.md` | Sofiia | пакет передачі знань і декларація Bus Factor |
| 2026-11-26 | уся база знань | Sofiia | міграція в піраміду MkDocs (ЛР11): owner / status / review_date перенесено у front matter кожної сторінки |
| 2026-11-26 | `docs/api/*`, ADR-0006, `CHANGELOG.md`, ISD | Sofiia | API-first контракт OpenAPI, Swagger UI, SDK; CI-конвеєр `docs.yml` і DoD docs-or-don't-merge (ЛР11) |

## Пов'язані документи

- [[sdd]] · [[isd]] — документи паспорта
- [[handover]] — передача знань
- [[0005-documentation-pyramid-mkdocs|ADR-0005]] — чому паспорт у front matter
