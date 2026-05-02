from fastapi import APIRouter, Depends, HTTPException
from typing import List
from models.inquiry import InquiryCreate, InquiryResponse
from database import get_db
from core.deps import get_current_user
from bson import ObjectId

router = APIRouter()

@router.post("/", response_model=InquiryResponse)
async def create_inquiry(inquiry: InquiryCreate, current_user: dict = Depends(get_current_user)):
    if current_user["role"] != "buyer":
        raise HTTPException(status_code=403, detail="Only buyers can create inquiries")
        
    db = get_db()
    product = await db["products"].find_one({"_id": ObjectId(inquiry.product_id)})
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
        
    inquiry_doc = {
        "product_id": inquiry.product_id,
        "buyer_id": current_user["id"],
        "seller_id": product["seller_id"],
        "status": "pending",
        "requested_quantity": inquiry.requested_quantity,
        "messages": [
            {
                "sender_id": current_user["id"],
                "message": inquiry.initial_message,
                "offered_price": None,
                "timestamp": __import__("datetime").datetime.utcnow().isoformat()
            }
        ]
    }
    
    result = await db["inquiries"].insert_one(inquiry_doc)
    inquiry_doc["id"] = str(result.inserted_id)
    return inquiry_doc

@router.get("/", response_model=List[InquiryResponse])
async def get_inquiries(current_user: dict = Depends(get_current_user)):
    db = get_db()
    role_field = "buyer_id" if current_user["role"] == "buyer" else "seller_id"
    
    cursor = db["inquiries"].find({role_field: current_user["id"]})
    inquiries = await cursor.to_list(length=100)
    
    for inquiry in inquiries:
        inquiry["id"] = str(inquiry.pop("_id"))
        # Fetch product info
        product = await db["products"].find_one({"_id": ObjectId(inquiry["product_id"])})
        if product:
            inquiry["product_name"] = product.get("name", "Unknown")
            inquiry["base_price"] = product.get("price_per_unit", 0.0)
            # Fetch seller info
            seller = await db["users"].find_one({"id": inquiry["seller_id"]})
            if seller:
                inquiry["seller_company"] = seller.get("company_name", "Global Seller Co.")
                inquiry["seller_type"] = seller.get("business_type", "Manufacturer")
        
        # Fetch buyer info
        buyer = await db["users"].find_one({"id": inquiry["buyer_id"]})
        if buyer:
            inquiry["buyer_name"] = buyer.get("username", "Buyer")
        
    return inquiries
