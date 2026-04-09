from datetime import datetime
from decimal import Decimal

from pydantic import BaseModel, Field, field_validator


class ProductBase(BaseModel):
    nombre: str = Field(min_length=2, max_length=150)
    descripcion: str | None = None
    imagenes: list[str] | None = None
    cantidad: int = Field(ge=0)
    precio: Decimal = Field(ge=0)

    @field_validator("nombre")
    @classmethod
    def validate_nombre(cls, value: str) -> str:
        clean_value = value.strip()
        if not clean_value:
            raise ValueError("El nombre no puede estar vacío")
        return clean_value


class ProductCreate(ProductBase):
    id_user: int


class ProductUpdate(BaseModel):
    nombre: str | None = Field(default=None, min_length=2, max_length=150)
    descripcion: str | None = None
    imagenes: list[str] | None = None
    cantidad: int | None = Field(default=None, ge=0)
    precio: Decimal | None = Field(default=None, ge=0)


class ProductOut(ProductBase):
    id: int
    id_user: int
    created_at: datetime

    model_config = {"from_attributes": True}
