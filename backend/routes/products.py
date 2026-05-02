from fastapi import APIRouter, Depends, HTTPException
from typing import List
from models.product import ProductCreate, ProductResponse
from database import get_db
from core.deps import get_current_user
from bson import ObjectId

router = APIRouter()

@router.post("/", response_model=ProductResponse)
async def create_product(product: ProductCreate, current_user: dict = Depends(get_current_user)):
    if current_user["role"] != "seller":
        raise HTTPException(status_code=403, detail="Only sellers can list products")
        
    db = get_db()
    product_dict = product.dict()
    product_dict["seller_id"] = current_user["id"]
    
    result = await db["products"].insert_one(product_dict)
    product_dict["id"] = str(result.inserted_id)
    
    return product_dict

@router.get("/", response_model=List[ProductResponse])
async def get_products():
    db = get_db()
    products_cursor = db["products"].find()
    products = await products_cursor.to_list(length=100)
    
    for product in products:
        product["id"] = str(product.pop("_id"))
        # Fetch seller details
        seller = await db["users"].find_one({"_id": ObjectId(product["seller_id"])})
        if seller:
            product["seller_company_name"] = seller.get("company_name", "Unknown")
            product["seller_business_type"] = seller.get("business_type", "Manufacturer")
            
    return products

@router.get("/{product_id}", response_model=ProductResponse)
async def get_product(product_id: str):
    db = get_db()
    product = await db["products"].find_one({"_id": ObjectId(product_id)})
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
        
    product["id"] = str(product.pop("_id"))
    return product
