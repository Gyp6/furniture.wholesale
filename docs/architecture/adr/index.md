---
title: "Кущ архітектурних рішень (ADR)"
owner: Sofiia
status: published
review_date: 2027-05-25
tags: [architecture]
---

# Architecture Decision Records — Furniture.Wholesale

Записи архітектурних рішень за шаблоном Лекції 8: **номер · статус · контекст · розглянуті альтернативи · рішення · наслідки**.

Правила:

- Запис фіксується в момент прийняття рішення і **ніколи не переписується заднім числом**.
- Якщо рішення змінюється, старий запис отримує статус `Superseded by ADR-NNNN`, а нове рішення — новий номер.
- Статуси: `Proposed` → `Accepted` → (`Deprecated` | `Superseded`).

| № | Рішення | Статус | Дата рішення | Автор |
|---|---|---|---|---|
| [ADR-0001](0001-modular-monolith.md) | Модульний моноліт на NestJS | Accepted | 2026-04-10 | Max |
| [ADR-0002](0002-postgresql-prisma-data-store.md) | PostgreSQL + Prisma ORM як основне сховище | Accepted | 2026-05-13 | Max, Sofiia |
| [ADR-0003](0003-resilient-fx-integration.md) | Синхронна інтеграція з НБУ з таймаутом, retry і fallback | Accepted | 2026-11-05 | Sofiia |
| [ADR-0004](0004-documentation-as-code.md) | Документація як код: Markdown + Mermaid у `docs/` і ворота «зміна коду = зміна документації» | **Superseded** by ADR-0005 | 2026-11-26 | Sofiia |
| [ADR-0005](0005-documentation-pyramid-mkdocs.md) | Чотирирівнева піраміда, MkDocs Material, front matter-паспорти, CODEOWNERS | Accepted | 2026-11-26 | Sofiia |
| [ADR-0006](0006-api-first-openapi-contract.md) | API-first: контракт OpenAPI 3.0 як SSOT, Swagger UI, SDK, Spectral | Accepted | 2026-11-26 | Sofiia |

> ADR-0001 перенесено з `docs/adr/ADR-001-system-style.md` без зміни тексту рішення: перелік модулів у ньому (`Auth`, `User`, `Core`, `Billing`) відповідає моменту рішення. Чинна структура модулів — у [SDD](../sdd.md#32-api--server).

## Пов'язані документи

- [[sdd]] — як рішення втілені в будові системи
- [[isd]] — як рішення втілені в розгортанні
- [[maintenance]] — коли потрібен новий ADR
