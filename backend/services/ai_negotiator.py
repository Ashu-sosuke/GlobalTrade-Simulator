import random

def calculate_counter_offer(buyer_offer: float, seller_price: float):
    """
    Improved AI Logic for deal negotiation.
    Calculates deterministic win probability based on price ratios.
    """
    if not seller_price or seller_price <= 0:
        return {
            "suggested_counter": buyer_offer,
            "win_probability": 50,
            "message": "Invalid base price for analysis."
        }

    if buyer_offer >= seller_price:
        return {
            "suggested_counter": buyer_offer,
            "win_probability": 100,
            "acceptable_range": f"${seller_price} - ${buyer_offer}",
            "message": "Excellent! The offer matches or exceeds your base price. Close the deal now."
        }
        
    ratio = buyer_offer / seller_price
    
    # Win probability logic: 
    # If ratio is 0.9 (10% discount), prob is high (~80%)
    # If ratio is 0.5 (50% discount), prob is very low (~10%)
    win_probability = int(pow(ratio, 3) * 100)
    
    # Clamp win probability
    win_probability = max(5, min(99, win_probability))
    
    if ratio < 0.6:
        suggested_counter = seller_price * 0.92
        msg = f"This offer is too low (only {int(ratio*100)}% of base). Counter with a slight discount of 8% to test their seriousness."
    elif ratio < 0.8:
        suggested_counter = seller_price * 0.88
        msg = f"The buyer is aggressive. A counter-offer at 12% off base (${round(suggested_counter, 2)}) is a strong starting point."
    elif ratio < 0.95:
        suggested_counter = (seller_price + buyer_offer) / 2
        msg = f"You are close! Meeting halfway at ${round(suggested_counter, 2)} has a {win_probability+10}% chance of immediate acceptance."
    else:
        suggested_counter = seller_price
        msg = "The gap is minimal. Stick to your base price or offer a symbolic 1% discount to close."

    return {
        "suggested_counter": round(suggested_counter, 2),
        "win_probability": win_probability,
        "acceptable_range": f"${round(seller_price * 0.85, 2)} - ${seller_price}",
        "message": msg
    }
