from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class Message(BaseModel):
    sender_id: str
    message: str
    offered_price: Optional[float] = None
    timestamp: datetime = datetime.utcnow()

class InquiryCreate(BaseModel):
    product_id: str
    initial_message: str
    requested_quantity: int

class InquiryResponse(BaseModel):
    id: str
    product_id: str
    product_name: Optional[str] = "Unknown"
    base_price: Optional[float] = 0.0
    buyer_id: str
    seller_id: str
    status: str # "pending", "negotiating", "accepted", "rejected"
    requested_quantity: int
    messages: List[Message] = []
