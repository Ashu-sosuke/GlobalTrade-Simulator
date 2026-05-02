from fastapi import APIRouter, Depends
from pydantic import BaseModel
from services.ai_negotiator import calculate_counter_offer
from services.profit_calculator import calculate_profit
from services.logistics_simulator import simulate_route
from core.deps import get_current_user

router = APIRouter()

class NegotiateRequest(BaseModel):
    buyer_offer: float
    seller_price: float

class ProfitRequest(BaseModel):
    cost_price: float
    selling_price: float
    shipping_cost: float
    duty_percentage: float
    quantity: int

class LogisticsRequest(BaseModel):
    origin: str
    destination: str

@router.post("/negotiate")
async def ai_negotiate(request: NegotiateRequest, current_user: dict = Depends(get_current_user)):
    return calculate_counter_offer(request.buyer_offer, request.seller_price)

@router.post("/profit")
async def ai_profit(request: ProfitRequest, current_user: dict = Depends(get_current_user)):
    return calculate_profit(
        request.cost_price, 
        request.selling_price, 
        request.shipping_cost, 
        request.duty_percentage, 
        request.quantity
    )

@router.post("/logistics")
async def ai_logistics(request: LogisticsRequest, current_user: dict = Depends(get_current_user)):
    return simulate_route(request.origin, request.destination)
