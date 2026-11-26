# Changelog

Історія змін **публічного API-контракту** ([`docs/api/openapi.yaml`](docs/api/openapi.yaml)) і версій сайту документації. Формат — [Keep a Changelog](https://keepachangelog.com/uk/1.1.0/), версії контракту — [SemVer](https://semver.org/lang/uk/): MAJOR — несумісна зміна, MINOR — новий маршрут або поле, PATCH — уточнення опису.

## [API 1.1.0] — 2026-11-26

### Added

- `GET /api/v1/products/price-list/export` (`exportPriceListCsv`) — вивантаження прайс-листа в CSV для Excel / 1C (ЛР8) із заголовками `X-FX-Source`, `X-Degraded`.
- Поля `rateSource`, `degraded`, `fxAttempts` у `PriceList` — ознака м'якої деградації при збої НБУ (краш-тест ЛР10, [ADR-0003](docs/architecture/adr/0003-resilient-fx-integration.md)).

## [API 1.0.0] — 2026-11-26

### Added

- Перша версія контракту API-first ([ADR-0006](docs/architecture/adr/0006-api-first-openapi-contract.md)): `getHealth`, `getDbHealth`, `getPriceList`, `getProductById`; єдина схема помилки `ApiError`.

## Документація

| Тег | Що зафіксовано |
|---|---|
| `docs-v1.0` | Піраміда документації, MkDocs Material, front matter-паспорти, CODEOWNERS, ADR-0005 |
| `docs-v2.0` | API-first контракт, Swagger UI, SDK, Spectral, CI-конвеєр `docs.yml` з `--strict` і GitHub Pages |
