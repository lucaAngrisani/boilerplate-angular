---
applyTo: "src/app/models/**/*.ts"
---

# API DTO and Model Mapping Guidelines

The project does not include a mapping library. Keep API payload types (DTOs) separate from application models when their shapes differ, and map between them with small, pure, typed functions at the API boundary.

## Rules

- Define DTOs and application models in `src/app/models/`.
- Keep mapping functions explicit and deterministic; do not hide network or state changes in a mapper.
- Treat data from HTTP responses as untrusted at runtime. An `HttpClient` generic only describes the expected type; it does not validate the payload.
- Validate external data at runtime when the API contract is not trusted or validation is required.
- Do not add a mapping library or decorator-based mapping pattern unless it is added as a project dependency and intentionally adopted.
