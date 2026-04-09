# FastAPI Engineering Skill

- **Estructura:** Seguir siempre el patrón `app/models`, `app/schemas`, `app/api`.
- **Base de Datos:** Usar SQLAlchemy con sesiones asíncronas si es posible.
- **Validación:** Cada entrada de datos debe tener un `Schema` de Pydantic con validadores (`@validator`).
- **Seguridad:** Implementar OAuth2 con JWT para rutas protegidas.
- **Tipado:** Uso obligatorio de `Type Hints` en todas las funciones (ej: `def get_user(id: int) -> UserSchema:`).