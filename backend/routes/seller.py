from fastapi import APIRouter, Depends, HTTPException
from database import get_db
from core.deps import get_current_user
from bson import ObjectId
from datetime import datetime, timedelta

router = APIRouter()


def _seller_only(user: dict):
    if user["role"] != "seller":
        raise HTTPException(status_code=403, detail="Only sellers can access this endpoint")


@router.get("/dashboard")
async def seller_dashboard(current_user: dict = Depends(get_current_user)):
    """Aggregated seller analytics — KPIs, demand heatmap, top products."""
    _seller_only(current_user)
    db = get_db()
    seller_id = current_user["id"]

    # --- Products ---
    products_cursor = db["products"].find({"seller_id": seller_id})
    products = await products_cursor.to_list(length=200)
    product_map = {}
    for p in products:
        pid = str(p["_id"])
        product_map[pid] = {
            "id": pid,
            "name": p["name"],
            "category": p.get("category", ""),
            "price_per_unit": p.get("price_per_unit", 0),
            "moq": p.get("moq", 0),
            "available_quantity": p.get("available_quantity", 0),
            "origin_country": p.get("origin_country", ""),
        }

    # --- Inquiries for this seller ---
    inq_cursor = db["inquiries"].find({"seller_id": seller_id})
    inquiries = await inq_cursor.to_list(length=500)

    # Status counts
    status_counts = {"pending": 0, "negotiating": 0, "accepted": 0, "rejected": 0}
    revenue_potential = 0.0
    product_demand = {}  # product_id -> { count, total_qty }
    recent_inquiries = []

    for inq in inquiries:
        st = inq.get("status", "pending")
        status_counts[st] = status_counts.get(st, 0) + 1

        pid = inq.get("product_id", "")
        qty = inq.get("requested_quantity", 0)
        product_info = product_map.get(pid, {})

        if st == "accepted":
            revenue_potential += product_info.get("price_per_unit", 0) * qty

        # Demand tracking
        if pid not in product_demand:
            product_demand[pid] = {"inquiry_count": 0, "total_qty_demanded": 0}
        product_demand[pid]["inquiry_count"] += 1
        product_demand[pid]["total_qty_demanded"] += qty

        # Gather buyer info
        buyer_id = inq.get("buyer_id")
        buyer = await db["users"].find_one({"_id": ObjectId(buyer_id)}) if buyer_id else None
        buyer_info = {
            "company_name": buyer.get("company_name", "Unknown") if buyer else "Unknown",
            "country": buyer.get("country", "N/A") if buyer else "N/A",
        }

        recent_inquiries.append({
            "id": str(inq["_id"]),
            "product_id": pid,
            "product_name": product_info.get("name", "Unknown Product"),
            "buyer_company": buyer_info["company_name"],
            "buyer_country": buyer_info["country"],
            "status": st,
            "is_read": inq.get("is_read", False),
            "requested_quantity": qty,
            "message_count": len(inq.get("messages", [])),
            "last_message": inq.get("messages", [{}])[-1].get("message", "") if inq.get("messages") else "",
            "created_at": inq.get("messages", [{}])[0].get("timestamp", "") if inq.get("messages") else "",
        })

    # Sort recent inquiries — unread first, then by status priority
    recent_inquiries.sort(key=lambda x: (x["is_read"], status_priority.get(x["status"], 99)))

    # Build product performance list
    product_performance = []
    for pid, info in product_map.items():
        demand = product_demand.get(pid, {"inquiry_count": 0, "total_qty_demanded": 0})
        heat = "hot" if demand["inquiry_count"] >= 3 else "warm" if demand["inquiry_count"] >= 1 else "cold"
        product_performance.append({
            **info,
            "inquiry_count": demand["inquiry_count"],
            "total_qty_demanded": demand["total_qty_demanded"],
            "heat": heat,
        })
    product_performance.sort(key=lambda x: x["inquiry_count"], reverse=True)

    # Calculate unread count for KPI
    unread_count = sum(1 for inq in recent_inquiries if not inq["is_read"] and inq["status"] == "pending")

    return {
        "kpi": {
            "total_products": len(products),
            "total_inquiries": len(inquiries),
            "pending_new": unread_count,
            "pending": status_counts["pending"],
            "negotiating": status_counts["negotiating"],
            "accepted": status_counts["accepted"],
            "rejected": status_counts["rejected"],
            "revenue_potential": round(revenue_potential, 2),
        },
        "product_performance": product_performance,
        "recent_inquiries": recent_inquiries,
    }


@router.post("/mark-read/{inquiry_id}")
async def mark_inquiry_as_read(inquiry_id: str, current_user: dict = Depends(get_current_user)):
    """Mark an inquiry as viewed by the seller."""
    _seller_only(current_user)
    db = get_db()
    
    result = await db["inquiries"].update_one(
        {"_id": ObjectId(inquiry_id), "seller_id": current_user["id"]},
        {"$set": {"is_read": True}}
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Inquiry not found or not authorized")
        
    return {"status": "success"}


@router.get("/notifications")
async def seller_notifications(current_user: dict = Depends(get_current_user)):
    """Return count of new pending inquiries for toast notifications."""
    _seller_only(current_user)
    db = get_db()
    seller_id = current_user["id"]

    pending_count = await db["inquiries"].count_documents({
        "seller_id": seller_id,
        "status": "pending",
        "is_read": {"$ne": True}
    })

    # Get the most recent pending inquiry for the toast message
    latest = await db["inquiries"].find_one(
        {"seller_id": seller_id, "status": "pending", "is_read": {"$ne": True}},
        sort=[("_id", -1)]
    )

    latest_info = None
    if latest:
        product = await db["products"].find_one({"_id": ObjectId(latest["product_id"])}) if latest.get("product_id") else None
        buyer = await db["users"].find_one({"_id": ObjectId(latest["buyer_id"])}) if latest.get("buyer_id") else None
        latest_info = {
            "inquiry_id": str(latest["_id"]),
            "product_name": product.get("name", "Unknown") if product else "Unknown",
            "buyer_company": buyer.get("company_name", "Unknown") if buyer else "Unknown",
            "buyer_country": buyer.get("country", "N/A") if buyer else "N/A",
            "requested_quantity": latest.get("requested_quantity", 0),
        }

    return {
        "pending_count": pending_count,
        "latest_pending": latest_info,
    }
