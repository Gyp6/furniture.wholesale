---
title: Рівень 2 — Developer Docs
owner: Sofiia
status: published
review_date: 2027-02-24
tags: [developer]
---

# Рівень 2. Developer Docs — як приєднатися до розробки?

| Сторінка | Відповідає на питання |
|---|---|
| [[local-setup]] | Як підняти систему на своєму комп'ютері, які версії інструментів, як запускати тести і Prisma |
| [[CONTRIBUTING]] | Як зробити першу зміну: гілки, коміти, PR, рев'ю |
| [[code-style]] | Іменування, структура файлів, правила TypeScript / ESLint, тести |
| [[maintenance]] | Хто власник документа, коли його переглядати, правило «зміна коду = зміна документації» |
| [[handover]] | Хто що знає (Bus Factor), онбординг, передача системи |

## Шлях новачка

1. Прочитай [README](https://github.com/Gyp6/furniture.wholesale#readme) і [SDD §1–3](../architecture/sdd.md) — 15 хвилин, щоб зрозуміти модулі.
2. Запусти систему за [[local-setup]] і перевір `GET /api/v1/health`.
3. Увійди тестовими обліковими записами під ролями SUPPLIER і RETAILER, створи бандл і замовлення.
4. Запусти тести: `cd server && bun test` — усі мають бути зелені.
5. Зроби першу зміну за [[CONTRIBUTING]] — разом з оновленою документацією.

## Команда

| Роль | Ім'я | GitHub |
|---|---|---|
| PM | Mariia Hutsuliak | MariiaHutsuliak |
| Backend-Dev | Hrushko Maksym | [Yanbellq](https://github.com/Yanbellq) |
| Frontend-Dev, QA-інженерія, документація | Stepanyatova Sophia | SSophiaStep |
| QA | Buriak Ivan | Vabu000 |
| DBA | Maksym Koka | Maksik |
