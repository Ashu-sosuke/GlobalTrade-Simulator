import random

def simulate_route(origin: str, destination: str):
    """
    Mock logistics simulator.
    """
    # Dummy logic to generate random days and cost
    base_days = random.randint(5, 30)
    base_cost = random.randint(500, 5000)
    
    # Introduce random delays
    delay_chance = random.random()
    delay_days = random.randint(2, 10) if delay_chance > 0.7 else 0
    
    total_days = base_days + delay_days
    
    # Create a dummy route path
    hubs = ["Dubai", "Singapore", "Rotterdam", "Los Angeles", "Hong Kong", "Hamburg", "Panama Canal"]
    hub = random.choice(hubs)
    
    route_path = f"{origin} -> {hub} -> {destination}"
    
    return {
        "route_path": route_path,
        "estimated_time_days": total_days,
        "estimated_cost": base_cost,
        "delay_prediction_days": delay_days,
        "status": "Delayed" if delay_days > 0 else "On Time"
    }
