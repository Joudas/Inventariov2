# Estándares de Codificación - Proyecto Inventario

## Backend (FastAPI)
- Usar **Python 3.10+**.
- Seguir arquitectura modular (`app/models`, `app/schemas`, `app/api`).
- Validar todo con **Pydantic**.
- Conexión a Base de Datos mediante **MySQL** (Sesiones).

## Frontend (React)
- Estilo con **Tailwind CSS** (Mobile-First).
- Estructura de carpetas por funcionalidad (`src/pages`, `src/components`).
- Usar **Custom Hooks** para la lógica de API y Auth.

## Seguridad
- Implementar **JWT** para rutas protegidas.
- Manejar errores de forma semántica (401 Unauthorized, 404 Not Found).