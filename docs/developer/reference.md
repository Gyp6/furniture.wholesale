---
title: Довідник коду (TypeDoc)
owner: Sofiia
status: published
review_date: 2027-02-24
tags: [developer]
---

# Довідник коду бекенду (TypeDoc)

Статичний довідник генерується з JSDoc-коментарів TypeScript (екосистема Node.js — аналог Sphinx autodoc / godoc) і підключений окремим розділом бази знань. Охоплює модулі, які найчастіше змінюються і мають контракти: прайс-лист і FX-клієнт (ЛР2, ЛР7), CSV-експорт на композиції (ЛР8), порти модуля замовлень (ЛР8).

**[Відкрити довідник коду →](reference/api/index.html)**

```bash
npx -y typedoc@0.28 --options tools/docs-site/typedoc.json   # -> docs/developer/reference/api/
```

Довідник не комітиться (`.gitignore`): CI генерує його перед `mkdocs build --strict`, тому він завжди відповідає коду поточного коміту. Як писати коментарі, що потрапляють у довідник, — [[code-style]].
