import random

def calculate_profit(cost_price: float, selling_price: float, shipping_cost: float, duty_percentage: float, quantity: int):
    total_cost_price = cost_price * quantity
    total_selling_price = selling_price * quantity
    
    import_duty = total_cost_price * (duty_percentage / 100)
    total_expenses = total_cost_price + shipping_cost + import_duty
    
    net_profit = total_selling_price - total_expenses
    profit_margin = (net_profit / total_selling_price) * 100 if total_selling_price > 0 else 0
    
    return {
        "total_cost": round(total_expenses, 2),
        "net_profit": round(net_profit, 2),
        "profit_margin_percent": round(profit_margin, 2)
    }
