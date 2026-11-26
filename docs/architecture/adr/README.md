<!-- doc-owner: Sofiia · category: architectural · review-cycle: 180 days · see docs/maintenance.md -->
# Architecture Decision Records — Furniture.Wholesale

Записи архітектурних рішень за шаблоном Лекції 8: **номер · статус · контекст · розглянуті альтернативи · рішення · наслідки**.

Правила:
- Запис фіксується в момент прийняття рішення і **ніколи не переписується заднім числом**.
- Якщо рішення змінюється, старий запис отримує статус `Superseded by ADR-NNNN`, а нове рішення — новий номер.
- Статуси: `Proposed` → `Accepted` → (`Deprecated` | `Superseded`).

| № | Рішення | Статус | Дата рішення | Автор |
|---|---|---|---|---|
| [ADR-0001](../../adr/ADR-001-system-style.md) | Модульний моноліт на NestJS | Accepted | 2026-04-10 | Max |
| [ADR-0002](0002-postgresql-prisma-data-store.md) | PostgreSQL + Prisma ORM як основне сховище | Accepted | 2026-05-13 | Max, Sofiia |
| [ADR-0003](0003-resilient-fx-integration.md) | Синхронна інтеграція з НБУ з таймаутом, retry і fallback | Accepted | 2026-11-05 | Sofiia |
| [ADR-0004](0004-documentation-as-code.md) | Документація як код: Markdown + Mermaid у `docs/` і ворота «зміна коду = зміна документації» | Accepted | 2026-11-26 | Sofiia |

> ADR-0001 лежить у старому каталозі `docs/adr/` і не переноситься: перелік модулів у ньому (`Auth`, `User`, `Core`, `Billing`) відповідає моменту рішення. Чинна структура модулів — у [SDD](../../sdd.md#32-api--server).
