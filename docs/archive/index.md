---
title: Архів (deprecated)
owner: Sofiia
status: published
review_date: 2027-05-25
tags: [architecture]
---

# Архів застарілих документів

Ці документи **не видалено**: вони мають `status: deprecated` у front matter і банер з посиланням на актуальну сторінку. На сайт вони не публікуються (`exclude_docs` у `mkdocs.yml`), щоб їх не сприймали як опис поточної системи; текст доступний у репозиторії.

| Документ | Чому deprecated | Актуальний документ |
|---|---|---|
| [SAD-001 Internal View](https://github.com/Gyp6/furniture.wholesale/blob/main/docs/archive/SAD-001-internal-view.md) | модулі `billing`, `user`, папка `/src/shared` не існують | [[sdd]] |
| [API contract & specification](https://github.com/Gyp6/furniture.wholesale/blob/main/docs/archive/api-contract-specification.md) | маршрути `/api/v1/catalog`, `/api/v1/auth/login` не існують | [API Docs](../api/index.md) |
| [Data contracts specification](https://github.com/Gyp6/furniture.wholesale/blob/main/docs/archive/data-contracts-specification.md) | сценарій «Billing Module» не існує | [[sdd]] §4, [API Docs](../api/index.md) |
| [Data flow](https://github.com/Gyp6/furniture.wholesale/blob/main/docs/archive/data-flow.md) | потік через «Billing Module» | [[sdd]] §6 |
| [Пояснювальна записка MVP](https://github.com/Gyp6/furniture.wholesale/blob/main/docs/archive/EXPLANATORY_NOTE.md) | знімок стану на червень 2026 | [[sdd]], [[isd]] |
| [Test Summary MVP](https://github.com/Gyp6/furniture.wholesale/blob/main/docs/archive/TEST_SUMMARY.md) | 5 сценаріїв Jest, червень 2026 | [[local-setup]] → «Тести» |
| `docs/design/*.png`, `docs/marketing_kit/` | макети і бізнес-матеріали без інженерного споживача | Figma-проєкт команди |

Старі адреси сторінок, перенесених у ЛР11 (`docs/sdd.md`, `docs/isd.md`, `docs/maintenance.md`, `docs/handover.md`, `docs/adr/ADR-001-system-style.md`, `docs/specs/code-style-guide.md`), переспрямовуються на нові через `redirect_maps`.
