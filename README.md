# 🛋️ Furniture.Wholesale

<div align="center">

**B2B-маркетплейс меблів для бізнесів — Gyp6.sale**

[Швидкий старт](#-швидкий-старт) • [База знань](https://gyp6.github.io/furniture.wholesale/) •
[API](https://gyp6.github.io/furniture.wholesale/api/) • [Як зробити внесок](docs/developer/CONTRIBUTING.md)

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Next.js](https://img.shields.io/badge/next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![NestJS](https://img.shields.io/badge/nestjs-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![License](https://img.shields.io/badge/License-Apache--2.0-green.svg)

</div>

---

## 🎯 Що це

**Furniture.Wholesale** об'єднує **постачальників** меблів, які публікують товари й готові комплекти, і оптових **покупців** — ритейлерів, дизайнерів інтер'єрів, HoReCa. Покупці збирають «бандли» під простір (кухня, офіс, номер готелю) і оформлюють оптове замовлення, яке система розбиває на підзамовлення по постачальниках. Оптовий прайс-лист перераховується в гривні за курсом НБУ і вивантажується в CSV для Excel / 1C.

Стек: Next.js 16 · NestJS 11 + Fastify (Bun) · Prisma 7 + PostgreSQL 18 · Redis · S3 · Docker.

## ⚡ Швидкий старт

```bash
git clone https://github.com/Gyp6/furniture.wholesale.git && cd furniture.wholesale
bun install --frozen-lockfile && (cd server && bun install --frozen-lockfile) && (cd client && bun install --frozen-lockfile)
cp server/.env.example server/.env && cp client/.env.example client/.env && cp .env.example .env
make env-up && make s3-setup && make s3-cors                              # Redis + LocalStack (S3)
cd server && bunx prisma db push && bunx prisma db seed && bun run dev   # API :4200
cd client && bun run dev                                                 # Web :3000 (другий термінал)
```

Перевірка: `curl http://localhost:4200/api/v1/health` → `"status": "OK"`. Покроково, тестові облікові записи і тести — [Локальне середовище](docs/developer/local-setup.md).

## 📚 База знань

Сайт: **<https://gyp6.github.io/furniture.wholesale/>** — збирається з `docs/` у CI (`mkdocs build --strict`) і публікується на GitHub Pages.

| Рівень | Питання | Де |
| --- | --- | --- |
| 1. README | Що це і як запустити? | цей файл |
| 2. Developer Docs | Як приєднатися до розробки? | [`docs/developer/`](docs/developer/index.md) |
| 3. API Docs | Як інтегруватися? | [`docs/api/`](docs/api/index.md) |
| 4. Architecture Docs | Чому система влаштована саме так? | [`docs/architecture/`](docs/architecture/index.md) — SDD, ISD, ADR |

Локальний перегляд сайту: `docker build -t gyp6-docs -f tools/docs-site/Dockerfile docs && docker run --rm -p 8000:8000 -v "${PWD}:/repo" gyp6-docs serve -a 0.0.0.0:8000`.

## 📄 Ліцензія і команда

[Apache 2.0](LICENSE) · команда — [CONTRIBUTORS.md](CONTRIBUTORS.md) · ролі і контакти — [Developer Docs](docs/developer/index.md#команда).
