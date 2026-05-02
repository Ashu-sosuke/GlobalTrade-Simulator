from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import connect_to_mongo, close_mongo_connection

from routes.auth import router as auth_router
from routes.products import router as products_router
from routes.inquiries import router as inquiries_router
from routes.negotiation import router as negotiation_router
from routes.ai import router as ai_router
from routes.documents import router as documents_router
from routes.seller import router as seller_router

app = FastAPI(title="GlobalTrade Simulator API")

# Setup CORS for the React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict this to your Vercel URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup_db_client():
    await connect_to_mongo()

@app.on_event("shutdown")
async def shutdown_db_client():
    await close_mongo_connection()

# Include routers
app.include_router(auth_router, prefix="/api/auth", tags=["Auth"])
app.include_router(products_router, prefix="/api/products", tags=["Products"])
app.include_router(inquiries_router, prefix="/api/inquiries", tags=["Inquiries"])
app.include_router(negotiation_router, prefix="/api/negotiation", tags=["Negotiation"])
app.include_router(ai_router, prefix="/api/ai", tags=["AI & Tools"])
app.include_router(documents_router, prefix="/api/documents", tags=["Documents"])
app.include_router(seller_router, prefix="/api/seller", tags=["Seller"])

@app.get("/")
def root():
    return {"message": "RELOADED GlobalTrade Simulator API v2"}
