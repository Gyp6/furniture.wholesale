---
title: Інтерактивна довідка API (Swagger UI)
owner: Sofiia
status: published
review_date: 2027-02-24
tags: [api]
---

# Інтерактивна довідка API

Довідка нижче **не копіює** контракт: Swagger UI рендерить безпосередньо файл [`openapi.yaml`](openapi.yaml) під час відкриття сторінки (плагін `mkdocs-swagger-ui-tag`). Зміна контракту в Git одразу змінює довідку — розсинхронізуватися їм фізично нема з чого.

!!! tip "Try it out"
    Кнопка **Try it out** надсилає справжній запит на сервер `http://localhost:4200`. Підніміть тестовий стенд `docker compose -f deploy/lab2/docker-compose.yaml up -d --build` — його CORS дозволяє запити з `http://localhost:8000` (локальний `mkdocs serve`) і з сайту GitHub Pages.

<swagger-ui src="openapi.yaml"/>
