from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from typing import Optional
from database import get_db
from core.deps import get_current_user
from bson import ObjectId

router = APIRouter()

class CounterOffer(BaseModel):
    message: str
    offered_price: Optional[float] = None
    action: Optional[str] = None # "accept", "reject", "counter"

@router.post("/{inquiry_id}")
async def negotiate(inquiry_id: str, offer: CounterOffer, current_user: dict = Depends(get_current_user)):
    db = get_db()
    inquiry = await db["inquiries"].find_one({"_id": ObjectId(inquiry_id)})
    
    if not inquiry:
        raise HTTPException(status_code=404, detail="Inquiry not found")
        
    if current_user["id"] not in [inquiry["buyer_id"], inquiry["seller_id"]]:
        raise HTTPException(status_code=403, detail="Not authorized for this negotiation")
        
    status = inquiry["status"]
    if offer.action == "accept":
        status = "accepted"
    elif offer.action == "reject":
        status = "rejected"
    else:
        status = "negotiating"
        
    new_message = {
        "sender_id": current_user["id"],
        "message": offer.message,
        "offered_price": offer.offered_price,
        "timestamp": __import__("datetime").datetime.utcnow().isoformat()
    }
    
    await db["inquiries"].update_one(
        {"_id": ObjectId(inquiry_id)},
        {"$push": {"messages": new_message}, "$set": {"status": status}}
    )
    
    return {"status": "success", "new_status": status}
