from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.core.security import get_current_user
from app.crud.crud_product import create_product, delete_product, get_product_by_id, get_products, update_product
from app.crud.crud_user import get_user_by_id
from app.models.user import User
from app.schemas.product import ProductCreate, ProductOut, ProductUpdate

router = APIRouter(prefix="/products", tags=["products"])


@router.post("/", response_model=ProductOut, status_code=status.HTTP_201_CREATED)
async def create_product_endpoint(
    product_in: ProductCreate,
    db: AsyncSession = Depends(get_db),
    _: User = Depends(get_current_user),
) -> ProductOut:
    owner = await get_user_by_id(db, product_in.id_user)
    if not owner:
        raise HTTPException(status_code=404, detail="El usuario dueño del producto no existe")

    product = await create_product(db, product_in)
    return ProductOut.model_validate(product)


@router.get("/", response_model=list[ProductOut])
async def list_products_endpoint(
    skip: int = 0,
    limit: int = 100,
    db: AsyncSession = Depends(get_db),
    _: User = Depends(get_current_user),
) -> list[ProductOut]:
    products = await get_products(db, skip=skip, limit=limit)
    return [ProductOut.model_validate(product) for product in products]


@router.get("/{product_id}", response_model=ProductOut)
async def get_product_endpoint(
    product_id: int,
    db: AsyncSession = Depends(get_db),
    _: User = Depends(get_current_user),
) -> ProductOut:
    product = await get_product_by_id(db, product_id)
    if not product:
        raise HTTPException(status_code=404, detail="Producto no encontrado")

    return ProductOut.model_validate(product)


@router.put("/{product_id}", response_model=ProductOut)
async def update_product_endpoint(
    product_id: int,
    product_in: ProductUpdate,
    db: AsyncSession = Depends(get_db),
    _: User = Depends(get_current_user),
) -> ProductOut:
    product = await get_product_by_id(db, product_id)
    if not product:
        raise HTTPException(status_code=404, detail="Producto no encontrado")

    updated = await update_product(db, product, product_in)
    return ProductOut.model_validate(updated)


@router.delete("/{product_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_product_endpoint(
    product_id: int,
    db: AsyncSession = Depends(get_db),
    _: User = Depends(get_current_user),
) -> None:
    product = await get_product_by_id(db, product_id)
    if not product:
        raise HTTPException(status_code=404, detail="Producto no encontrado")

    await delete_product(db, product)
