---
title: Як зробити внесок (CONTRIBUTING)
owner: Sofiia
status: published
review_date: 2027-02-24
tags: [developer]
---

# Як зробити внесок у Furniture.Wholesale

> Рівень 2 піраміди документації. Перед першою зміною підготуй середовище за [[local-setup]] і прочитай [[code-style]].

## Процес зміни

1. **Issue або задача.** Якщо бачиш баг — спершу перевір [Issues](https://github.com/Gyp6/furniture.wholesale/issues), потім створи новий: кроки відтворення, очікувана і фактична поведінка, версії Node.js / Bun / Docker.
2. **Гілка** від актуальної робочої гілки: `feat/<коротко>`, `fix/<коротко>`, `docs/<коротко>`.
3. **Коміти** у форматі [Conventional Commits](https://www.conventionalcommits.org/): `feat(catalog): …`, `fix(order): …`, `docs(api): …`. Один PR — одна функція або одне виправлення.
4. **Перевірки перед пушем:** `cd server && bun test`, `bun run lint`; pre-commit hook перевіряє цикломатичну складність змінених `.ts` (CC ≤ 10).
5. **Pull Request** за шаблоном `.github/pull_request_template.md`. Рев'ю документації обов'язкове для власника з `.github/CODEOWNERS`.

## Повідомлення про помилки

Баг-репорт має містити: що зроблено, що очікувалося, що сталося, і версії середовища. Скріншот або лог — бажано.

## Пов'язані документи

- [[local-setup]] — запуск системи локально
- [[code-style]] — іменування, структура, тести
- [[maintenance]] — власники документів і цикли перегляду
- [[handover]] — хто що знає в команді
