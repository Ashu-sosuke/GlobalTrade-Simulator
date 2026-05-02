import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
from bson import ObjectId

async def test_seller_endpoint():
    print("Testing seller data aggregation logic...")
    client = AsyncIOMotorClient("mongodb://localhost:27017")
    db = client["globaltrade"]
    
    # Get a seller
    seller = await db.users.find_one({"role": "seller"})
    if not seller:
        print("No seller found in DB!")
        return
        
    seller_id = str(seller["_id"])
    print(f"Testing for seller: {seller['email']} ({seller_id})")
    
    # 1. Products
    products_cursor = db["products"].find({"seller_id": seller_id})
    products = await products_cursor.to_list(length=200)
    print(f"Found {len(products)} products")
    
    # 2. Inquiries
    inq_cursor = db["inquiries"].find({"seller_id": seller_id})
    inquiries = await inq_cursor.to_list(length=500)
    print(f"Found {len(inquiries)} inquiries")
    
    # Test the logic that might fail
    for inq in inquiries:
        try:
            buyer_id = inq.get("buyer_id")
            if not buyer_id:
                print(f"Warning: Inquiry {inq['_id']} has no buyer_id")
                continue
            
            buyer = await db["users"].find_one({"_id": ObjectId(buyer_id)})
            if not buyer:
                print(f"Warning: Buyer {buyer_id} not found for inquiry {inq['_id']}")
        except Exception as e:
            print(f"Error processing inquiry {inq['_id']}: {e}")
            
    print("Logic test completed.")

if __name__ == "__main__":
    asyncio.run(test_seller_endpoint())
