---
title: База знань Furniture.Wholesale
owner: Sofiia
status: published
review_date: 2027-02-24
tags: [architecture, api, ops]
---

# База знань Furniture.Wholesale (Gyp6.sale)

B2B-маркетплейс меблів: постачальники публікують товари й комплекти, ритейлери, дизайнери і HoReCa збирають бандли під простір і оформлюють оптові замовлення. Ця база знань — **Documentation as Code**: кожна сторінка живе в Git поруч із кодом, проходить рев'ю власника (CODEOWNERS) і збирається в CI у режимі `mkdocs build --strict`.

## Піраміда документації

| Рівень | Питання | Де | Для кого |
|---|---|---|---|
| **1. README** | Що це і як запустити? | [README у репозиторії](https://github.com/Gyp6/furniture.wholesale#readme) | усі, 5 хвилин |
| **2. Developer Docs** | Як приєднатися до розробки? | [Developer Docs](developer/index.md) | новачок, розробник |
| **3. API Docs** | Як інтегруватися? | [API Docs](api/index.md) | розробник, QA, партнер |
| **4. Architecture Docs** | Чому система влаштована саме так? | [Architecture Docs](architecture/index.md) | архітектор, DevOps |

Кожен факт записаний в одному місці (Single Source of Truth): нижчі рівні не повторюють вищі, а посилаються на них.

## Паспорт сторінки

Кожна сторінка має front matter з власником, статусом і датою наступного перегляду; дата останньої зміни внизу сторінки ставиться автоматично з Git. Правила — у [[maintenance]].
