import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
from bson import ObjectId

async def check_db():
    client = AsyncIOMotorClient("mongodb://localhost:27017")
    db = client["globaltrade"]
    
    print("--- Users ---")
    users = await db.users.find().to_list(length=10)
    for u in users:
        print(f"ID: {u['_id']}, Email: {u['email']}, Role: {u['role']}, Company: {u.get('company_name')}")
        
    print("\n--- Inquiries ---")
    inquiries = await db.inquiries.find().to_list(length=10)
    for i in inquiries:
        print(f"ID: {i['_id']}, Buyer: {i.get('buyer_id')}, Seller: {i.get('seller_id')}, Product: {i.get('product_id')}")

if __name__ == "__main__":
    asyncio.run(check_db())
