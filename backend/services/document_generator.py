from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas
import os
import uuid

def generate_invoice_pdf(buyer_name: str, seller_name: str, product_name: str, quantity: int, price: float):
    """
    Generates a PDF invoice using reportlab and returns the file path.
    """
    os.makedirs("generated_docs", exist_ok=True)
    filename = f"generated_docs/invoice_{uuid.uuid4().hex[:8]}.pdf"
    
    c = canvas.Canvas(filename, pagesize=letter)
    width, height = letter
    
    c.setFont("Helvetica-Bold", 20)
    c.drawString(50, height - 50, "COMMERCIAL INVOICE")
    
    c.setFont("Helvetica", 12)
    c.drawString(50, height - 100, f"Seller: {seller_name}")
    c.drawString(50, height - 120, f"Buyer: {buyer_name}")
    
    c.drawString(50, height - 160, "-" * 80)
    c.drawString(50, height - 180, "Product Details")
    c.drawString(50, height - 200, f"Item: {product_name}")
    c.drawString(50, height - 220, f"Quantity: {quantity}")
    c.drawString(50, height - 240, f"Price per unit: ${price}")
    
    c.drawString(50, height - 260, "-" * 80)
    total = quantity * price
    c.setFont("Helvetica-Bold", 14)
    c.drawString(50, height - 290, f"TOTAL AMOUNT: ${total}")
    
    c.save()
    return filename
