from pydantic import BaseModel, Field
from typing import Optional

class ProductCreate(BaseModel):
    name: str
    category: str
    price_per_unit: float
    moq: int # Minimum Order Quantity
    origin_country: str
    available_quantity: int
    description: Optional[str] = None

class ProductResponse(ProductCreate):
    id: str
    seller_id: str
    seller_company_name: Optional[str] = "Unknown"
    seller_business_type: Optional[str] = "Manufacturer"
