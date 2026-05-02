from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import FileResponse
from pydantic import BaseModel
from services.document_generator import generate_invoice_pdf
from core.deps import get_current_user
import os

router = APIRouter()

class InvoiceRequest(BaseModel):
    buyer_name: str
    seller_name: str
    product_name: str
    quantity: int
    price: float

@router.post("/generate/invoice")
async def create_invoice(request: InvoiceRequest, current_user: dict = Depends(get_current_user)):
    filepath = generate_invoice_pdf(
        request.buyer_name,
        request.seller_name,
        request.product_name,
        request.quantity,
        request.price
    )
    
    if not os.path.exists(filepath):
        raise HTTPException(status_code=500, detail="Failed to generate document")
        
    return FileResponse(filepath, media_type="application/pdf", filename="invoice.pdf")
