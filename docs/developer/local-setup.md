---
title: Локальне середовище розробки
owner: Sofiia
status: published
review_date: 2027-02-24
tags: [developer, ops]
---

# Локальне середовище розробки

> Рівень 2 піраміди — **як приєднатися до розробки**. Короткий старт за 5 хвилин — у [README](https://github.com/Gyp6/furniture.wholesale#readme); середовища test / production, змінні і CI — в [ISD](../architecture/isd.md).

## Технічний стек

| Рівень             | Технологія     | Версія  | Призначення                   |
| ------------------ | -------------- | ------- | ----------------------------- |
| **Frontend**       | Next.js        | 16.2.9  | React фреймворк з SSR         |
|                    | React          | 19.2.7  | UI бібліотека                 |
|                    | TypeScript     | 6.x     | Типобезпека                   |
|                    | Tailwind CSS   | 4.3.1   | CSS фреймворк                 |
|                    | Shadcn UI      | 4.11.0  | UI компоненти                 |
|                    | TanStack Query | 5.101.0 | Управління станом та запитами |
|                    | TanStack Form  | 1.33.0  | Керування формами             |
|                    | Zustand        | 5.0.14  | Управління локальним станом   |
| **Backend**        | NestJS         | 11.1.27 | Node.js фреймворк             |
|                    | TypeScript     | 6.x     | Типобезпека                   |
|                    | Prisma         | 7.8.0   | ORM для БД                    |
|                    | Better Auth    | 1.6.20  | Аутентифікація                |
|                    | CASL           | 7.0.0   | Управління дозволами          |
|                    | BullMQ         | 5.79.1  | Черга задач (Job Queue)       |
| **База даних**     | PostgreSQL     | 18.3    | Основна реляційна БД          |
|                    | Redis          | 8.2.5   | Кешування та сесії            |
| **Infrastructure** | Docker         | Latest  | Контейнеризація               |
|                    | Docker Compose | Latest  | Оркестрація контейнерів       |


## Вимоги до середовища

### Системні вимоги (Hardware)
*   **Оперативна пам'ять (RAM):** Мінімум 4 GB (рекомендовано 8 GB або більше)
*   **Процесор (CPU):** 2 ядра або більше (рекомендовано 4 ядра)
*   **Дисковий простір:** ~5 GB вільного місця (з урахуванням Docker образів)

### Обов'язкове програмне забезпечення
*   **Node.js**: `24.x` або вище
*   **bun**: `1.3.x` або вище (використовується для управління залежностями та запуску)
*   **Docker**: `24.x.x` або вище
*   **Docker Compose**: `2.x.x` або вище
*   **Git**: `2.x.x` або вище

### Перевірка встановлених версій

```bash
node --version
bun --version
docker --version
docker-compose --version
git --version
```

### Опціонально
*   **Postman**: Для ручного тестування API
*   **PgAdmin**: Для графічного керування PostgreSQL (вже вбудований у `docker-compose.prod.yaml`)
*   **VS Code**: Рекомендовано з розширеннями ESLint, Prettier, Prisma, Tailwind CSS.

## Покроковий запуск

### 1. Клонування репозиторію

```bash
git clone https://github.com/Gyp6/furniture.wholesale.git
cd furniture.wholesale
```

### 2. Встановлення залежностей

Пакетний менеджер за замовчуванням — `bun` (дозволяє значно пришвидшити встановлення).

```bash
# Встановлення залежностей у корені та у підпапках клієнта і сервера
bun install --frozen-lockfile
cd client && bun install --frozen-lockfile && cd ..
cd server && bun install --frozen-lockfile && cd ..
```

### 3. Налаштування змінних оточення (.env)

Створіть локальні файли `.env` на основі шаблонів `.env.example`:

```bash
# Копіювання конфігураційних файлів
cp server/.env.example server/.env
cp client/.env.example client/.env
cp .env.example .env
```

*Примітка: Всі критичні параметри для локального запуску за замовчуванням уже мають робочі конфігурації. Для роботи OAuth або розсилки пошти необхідно буде надати власні ключі у `server/.env`.*

### 4. Запуск локальної інфраструктури (Docker)

Переконайтеся, що Docker Daemon запущено.

```bash
# Запуск контейнерів Redis та LocalStack (імітація S3)
make env-up

# Створення бакета S3 для меблів та встановлення правил CORS
make s3-setup
make s3-cors
```

### 5. Ініціалізація та посів бази даних (PostgreSQL)

Створіть базу даних PostgreSQL локально або скористайтеся контейнером, після чого виконайте команди:

```bash
cd server

# Запуск міграцій та створення структури таблиць
bunx prisma db push

# Заповнення бази даних тестовими даними (користувачі, товари, бандли)
bunx prisma db seed

cd ..
```

### 6. Запуск у режимі розробки

Запустіть обидві частини додатку в окремих вікнах терміналу:

```bash
# Термінал 1: Backend (NestJS)
cd server && bun run dev

# Термінал 2: Frontend (Next.js)
cd client && bun run dev
```

---

### Перевірка здоров'я (Health Check)

Коли додаток успішно запущено, сервіси доступні за адресами:
*   **Next.js Frontend:** [http://localhost:3000](http://localhost:3000)
*   **NestJS Backend API:** [http://localhost:4200/api](http://localhost:4200/api)
*   **Swagger API Docs:** [http://localhost:4200/docs/swagger](http://localhost:4200/docs/swagger)
*   **Scalar API Reference:** [http://localhost:4200/docs/scalar](http://localhost:4200/docs/scalar)
*   **PostgreSQL Port:** `5432` (доступи вказані у вашому `.env`)
*   **Redis Port:** `6379`

---

### Тестові облікові записи

Після успішного запуску посіву бази даних (`db seed`), використовуйте наступні облікові записи для перевірки різних рівнів доступу та кабінетів (всі акаунти використовують пароль `Password123`):

| Роль | Email | Пароль | Опис можливостей ролі |
| :--- | :--- | :--- | :--- |
| **ADMIN** | `admin@gyp6.sale` | `Password123` | Повне керування (зміна статусів замовлень, модерація, видалення товарів). |
| **SUPPLIER** | `supplier@gyp6.sale` | `Password123` | Постачальник меблів (додавання своїх продуктів, створення Supplier-бандлів). |
| **DESIGNER** | `designer@gyp6.sale` | `Password123` | Дизайнер інтер'єрів (доступ до CRM, збірка складних User-бандлів, шаринг). |
| **RETAILER** | `retailer@gyp6.sale` | `Password123` | Оптовий покупець (пошук меблів, оформлення замовлень, кабінет замовлень). |
| **HORECA** | `horeca@gyp6.sale` | `Password123` | Хорека |

## Лінтування та форматування

```bash
# Frontend
cd client
bun run lint      # Перевірка ESLint
bun run format    # Форматування Prettier

# Backend
cd server
bun run lint      # Перевірка ESLint
bun run format    # Форматування Prettier
```

## Тести

```bash
cd server

# Unit та інтеграційні тести (bun test, *.spec.ts поруч із кодом)
bun test

# Покриття
bun test --coverage

# Тести стійкості інтеграції з НБУ (ЛР2)
bun run test:resilience

# Мутаційне тестування (Stryker, ЛР5)
bunx stryker run

# E2E (Jest, legacy — server/test)
bun run test:e2e
```

Ворота якості перед злиттям (SonarQube, k6, складність, мутації) — [ISD §5](../architecture/isd.md#5-cicd-і-quality-gates).

## Prisma ORM

```bash
cd server

# Запустіть нову міграцію та оновіть клієнт
bunx prisma migrate dev --name describe_change

# Переглядайте дані в Prisma Studio
bunx prisma studio

# Очистіть БД та запустіть усі міграції заново
bunx prisma migrate reset

# Перевірте статус міграцій
bunx prisma migrate status
```

## Структура репозиторію

```
furniture.wholesale/
├── client/                          # Next.js фронтенд
│   ├── app/                         # Next.js App Router (сторінки та макети)
│   │   ├── (public)/                # Публічний роут-груп
│   │   │   ├── (auth)/              # Сторінки авторизації (login, register, forgot-password)
│   │   │   └── (core)/              # Основні CRM та публічні сторінки (catalog, bundle, cart, profile, etc.)
│   │   ├── layout.tsx               # Кореневий макет
│   │   ├── globals.scss             # Глобальні SCSS стилі
│   │   └── tailwind.css             # Tailwind стилі
│   ├── src/                         # Додатковий вихідний код клієнта
│   │   ├── components/              # React компоненти (ui, layout, sections, forms, pages)
│   │   ├── config/                  # Налаштування та конфігурація
│   │   ├── constants/               # Загальні константи
│   │   ├── hooks/                   # Користувацькі React хуки
│   │   ├── lib/                     # Ініціалізація сторонніх бібліотек (auth client, axios)
│   │   ├── providers/               # React контекст-провайдери (query client, themes)
│   │   ├── services/                # API-сервіси для взаємодії з бекендом
│   │   ├── store/                   # Глобальний стейт-менеджмент (Zustand)
│   │   ├── styles/                  # Допоміжні SCSS/CSS файли
│   │   └── utils/                   # Допоміжні функції
│   ├── public/                      # Статичні ресурси (іконки, зображення)
│   ├── package.json
│   └── tsconfig.json
│
├── server/                          # NestJS бекенд
│   ├── src/                         # Вихідний код сервера
│   │   ├── main.ts                  # Точка входу додатку
│   │   ├── core/                    # Ядро системи та NestJS конфігурації
│   │   │   ├── app.module.ts        # Кореневий NestJS модуль
│   │   │   ├── application/         # Прикладний рівень (guards, interceptors, services, DTOs)
│   │   │   ├── decorators/          # Користувацькі декоратори
│   │   │   ├── infrastructure/      # Інфраструктурні NestJS хелпери (api, config, middleware, pipes)
│   │   │   └── lib/                 # Інстанси сторонніх бібліотек
│   │   ├── common/                  # Спільний код (constants, dto, enums, filters, types, utils, validators)
│   │   ├── infrastructure/          # Інфраструктурні модулі та адаптери (casl, mail, otp, prisma, redis, s3, smart-sku)
│   │   └── modules/                 # Модулі бізнес-логіки
│   │       ├── auth/                # Аутентифікація та сесії (better-auth)
│   │       ├── bundle/              # Управління бандлами (комплектами меблів)
│   │       ├── catalog/             # Каталог продуктів та категорій
│   │       ├── identity/            # Профілі користувачів та компаній (User & Company)
│   │       └── order/               # Управління оптовими замовленнями
│   ├── src/infrastructure/prisma/   # Prisma: schema.prisma, migrations/, seed
│   ├── test/                        # Legacy E2E (Jest) і fakes для ЛР2
│   ├── package.json
│   └── tsconfig.json
│
├── deploy/                          # Конфігурації для розгортання
│   ├── docker-compose.yaml          # Локальне оточення (Redis, LocalStack)
│   ├── docker-compose.prod.yaml     # Продакшен стек (Next.js, NestJS, Postgres, Redis, LocalStack)
│   └── lab2/                        # Тестовий стенд: k6 + fake НБУ (ЛР2, ЛР5)
│
├── docs/                            # База знань (MkDocs): developer/ · api/ · architecture/ · audit/ · archive/
├── mkdocs.yml                       # Конфігурація сайту документації
├── tools/                           # Метрики якості: metrics/, hooks/, economics/, docs/
├── perf/                            # k6-сценарії і perf-ворота
│
├── shared/                          # Спільна папка для загальних типів/констант
├── Makefile                         # Зручні команди розробника
├── package.json                     # Конфігурація кореневого проекту
├── CONTRIBUTORS.md                  # Список авторів проекту
├── LICENSE                          # Ліцензія Apache-2.0
└── README.md                        # Рівень 1 піраміди документації
```

## Пов'язані документи

- [[CONTRIBUTING]] — як зробити першу зміну і пройти рев'ю
- [[code-style]] — стандарти коду
- [[isd]] — середовища dev / test / production
- [[sdd]] — модулі, з якими ти працюватимеш
