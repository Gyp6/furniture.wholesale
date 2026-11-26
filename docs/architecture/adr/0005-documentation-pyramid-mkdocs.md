---
title: "ADR-0005: Чотирирівнева піраміда документації і MkDocs Material"
owner: Sofiia
status: published
review_date: 2027-05-25
tags: [architecture, ops]
adr: "0005"
adr_status: Accepted
supersedes: "0004"
---

# ADR-0005: Чотирирівнева піраміда документації, MkDocs Material і front matter-паспорти

| Номер | Статус | Дата рішення | Автор | Заміщує |
|---|---|---|---|---|
| 0005 | **Accepted** | 2026-11-26 | Sofiia | [ADR-0004](0004-documentation-as-code.md) |

## Контекст

- [[0004-documentation-as-code|ADR-0004]] поклав документацію в `docs/` як Markdown, але без структури: SDD, ISD, регламент і handover лежали поруч у корені `docs/`, README розрісся до 700 рядків і дублював інструкції запуску, перелік маршрутів і правила внеску.
- Власники і цикли перегляду жили в окремій таблиці `docs/maintenance.md` — тобто дублювали факт, який має належати самому документу.
- Документацію читали лише на GitHub: без пошуку, без навігації, без дати зміни сторінки.

## Розглянуті альтернативи

| Варіант | За | Проти | Підсумок |
|---|---|---|---|
| Залишити як у ADR-0004 (плоский `docs/` + GitHub) | нічого не міняти | немає навігації і пошуку; README дублює все; власники в окремій таблиці | ✗ |
| Docusaurus | React, версіонування з коробки | Node-стек для сайту, MDX замість чистого Markdown, важче для Obsidian | ✗ |
| Wiki GitHub | вбудована | окремий репозиторій, немає рев'ю через PR і strict-збірки | ✗ |
| **MkDocs Material + чотирирівнева піраміда + front matter + Obsidian** | чистий Markdown (той самий файл відкривається в Obsidian), пошук, Mermaid, `--strict` ловить мертві посилання й сторінки поза навігацією, дата зміни з Git | Python-залежність для збірки (вирішено Docker-образом і CI) | ✅ обрано |

## Рішення

1. **Піраміда:** `README.md` (рівень 1) → `docs/developer/` (2) → `docs/api/` (3) → `docs/architecture/` (4). Кожен факт — в одному місці; нижчі рівні посилаються на вищі.
2. **Сайт:** MkDocs Material, мова `uk`, плагіни `search`, `mermaid2`, `git-revision-date-localized`, `roamlinks` (wikilinks Obsidian), `redirects`; збірка лише `--strict`.
3. **Паспорт сторінки:** front matter `owner`, `status` (draft / in-review / published / deprecated), `review_date`, `tags`; таблиця власників у `maintenance.md` скасована.
4. **Рев'ю:** `.github/CODEOWNERS` для `docs/`.
5. **ADR:** каталог `docs/architecture/adr/`, наскрізна нумерація `0001…`, статуси Proposed → Accepted → Superseded, запис не редагується — нове рішення отримує новий номер.

## Наслідки

**Позитивні:** README читається за 5 хвилин; інструкції не дублюються; дефект посилання зупиняє збірку; база знань відкривається як Obsidian Vault і має граф зв'язків.

**Негативні / ризики:** перенесені сторінки змінили адреси — потрібні переспрямування; wikilinks Obsidian (у подвійних квадратних дужках) працюють на сайті лише через плагін `roamlinks`.

## Пов'язані документи

- [[0004-documentation-as-code|ADR-0004]] — заміщене рішення
- [[maintenance]] — паспорт сторінки і цикли перегляду
- [[CONTRIBUTING]] — Definition of Done документації
