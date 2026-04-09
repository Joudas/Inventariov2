from fastapi import FastAPI

from app.api.v1.api import api_router
from app.core.config import settings
from app.core.database import Base, engine
from app.models import product, user  # noqa: F401

app = FastAPI(title=settings.PROJECT_NAME)
app.include_router(api_router, prefix=settings.API_V1_STR)


@app.on_event("startup")
async def on_startup() -> None:
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)


@app.get("/", tags=["root"])
def root():
    return {"message": "Bienvenido a Inventario API"}
