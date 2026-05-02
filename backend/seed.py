import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
from passlib.context import CryptContext

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

async def seed_db():
    print("Seeding database...")
    client = AsyncIOMotorClient("mongodb://localhost:27017")
    db = client["globaltrade"]
    
    await db.users.delete_many({})
    await db.products.delete_many({})
    await db.inquiries.delete_many({})
    
    sellers = [
        {
            "email": "seller@example.com",
            "password": pwd_context.hash("password123"),
            "role": "seller",
            "company_name": "TechManufacture Co.",
            "country": "China",
            "business_type": "Manufacturer"
        },
        {
            "email": "india_textiles@example.com",
            "password": pwd_context.hash("password123"),
            "role": "seller",
            "company_name": "Bharat Weaves Ltd.",
            "country": "India",
            "business_type": "Exporter"
        },
        {
            "email": "euro_chems@example.com",
            "password": pwd_context.hash("password123"),
            "role": "seller",
            "company_name": "EuroChemicals AG",
            "country": "Germany",
            "business_type": "Manufacturer"
        },
        {
            "email": "med_solutions@example.com",
            "password": pwd_context.hash("password123"),
            "role": "seller",
            "company_name": "HealthGlobal Systems",
            "country": "USA",
            "business_type": "Distributor"
        },
        {
            "email": "it_foods@example.com",
            "password": pwd_context.hash("password123"),
            "role": "seller",
            "company_name": "Milano Taste SpA",
            "country": "Italy",
            "business_type": "Manufacturer"
        },
        {
            "email": "kr_evparts@example.com",
            "password": pwd_context.hash("password123"),
            "role": "seller",
            "company_name": "HanTech EV Components",
            "country": "South Korea",
            "business_type": "Manufacturer"
        },
        {
            "email": "br_agriexport@example.com",
            "password": pwd_context.hash("password123"),
            "role": "seller",
            "company_name": "AgroBrasil Exportadora",
            "country": "Brazil",
            "business_type": "Exporter"
        },
        {
            "email": "jp_precision@example.com",
            "password": pwd_context.hash("password123"),
            "role": "seller",
            "company_name": "Nippon Precision Industries",
            "country": "Japan",
            "business_type": "Manufacturer"
        }
    ]
    
    seller_ids = []
    for s in sellers:
        res = await db.users.insert_one(s)
        seller_ids.append(str(res.inserted_id))
    
    buyers = [
        {
            "email": "buyer@example.com",
            "password": pwd_context.hash("password123"),
            "role": "buyer",
            "company_name": "Global Imports LLC",
            "country": "USA",
            "business_type": "Retailer"
        },
        {
            "email": "africa_dist@example.com",
            "password": pwd_context.hash("password123"),
            "role": "buyer",
            "company_name": "Sahara Distribution",
            "country": "Nigeria",
            "business_type": "Wholesaler"
        },
        {
            "email": "se_asia_trade@example.com",
            "password": pwd_context.hash("password123"),
            "role": "buyer",
            "company_name": "ASEAN Trade Corp",
            "country": "Singapore",
            "business_type": "Importer"
        },
        {
            "email": "uae_procurement@example.com",
            "password": pwd_context.hash("password123"),
            "role": "buyer",
            "company_name": "Gulf Procurement Solutions",
            "country": "UAE",
            "business_type": "Wholesaler"
        },
        {
            "email": "latam_imports@example.com",
            "password": pwd_context.hash("password123"),
            "role": "buyer",
            "company_name": "LatAm Import Partners",
            "country": "Brazil",
            "business_type": "Importer"
        }
    ]
    
    await db.users.insert_many(buyers)
    
    products = [
        # ── TechManufacture Co. (China) ──────────────────────────
        {
            "seller_id": seller_ids[0],
            "name": "Industrial Solar Panels (500W)",
            "category": "Energy",
            "price_per_unit": 120.0,
            "moq": 500,
            "origin_country": "China",
            "available_quantity": 10000,
            "description": "High-efficiency monocrystalline solar panels for industrial use."
        },
        {
            "seller_id": seller_ids[0],
            "name": "Smart Factory Automation PLCs",
            "category": "Electronics",
            "price_per_unit": 850.0,
            "moq": 50,
            "origin_country": "China",
            "available_quantity": 2000,
            "description": "Advanced Programmable Logic Controllers for IoT factory automation."
        },
        {
            "seller_id": seller_ids[0],
            "name": "5G Base Station Antenna Module",
            "category": "Electronics",
            "price_per_unit": 1200.0,
            "moq": 25,
            "origin_country": "China",
            "available_quantity": 800,
            "description": "Massive-MIMO antenna module for 5G NR base stations, sub-6GHz and mmWave support."
        },
        # ── Bharat Weaves Ltd. (India) ───────────────────────────
        {
            "seller_id": seller_ids[1],
            "name": "Sustainable Organic Cotton Fabric",
            "category": "Textiles",
            "price_per_unit": 12.5,
            "moq": 2000,
            "origin_country": "India",
            "available_quantity": 50000,
            "description": "GOTS certified organic cotton fabric, dyed with natural vegetable dyes."
        },
        {
            "seller_id": seller_ids[1],
            "name": "Hand-Woven Silk Carpets",
            "category": "Home Decor",
            "price_per_unit": 450.0,
            "moq": 10,
            "origin_country": "India",
            "available_quantity": 100,
            "description": "Exquisite hand-knotted silk carpets featuring traditional motifs."
        },
        {
            "seller_id": seller_ids[1],
            "name": "Recycled Polyester Yarn (rPET)",
            "category": "Textiles",
            "price_per_unit": 4.8,
            "moq": 5000,
            "origin_country": "India",
            "available_quantity": 120000,
            "description": "GRS-certified recycled polyester yarn made from post-consumer PET bottles."
        },
        {
            "seller_id": seller_ids[1],
            "name": "Bamboo Fiber Blend Fabric",
            "category": "Textiles",
            "price_per_unit": 15.0,
            "moq": 1000,
            "origin_country": "India",
            "available_quantity": 30000,
            "description": "Eco-friendly bamboo-cotton blend fabric with natural antibacterial properties."
        },
        # ── EuroChemicals AG (Germany) ───────────────────────────
        {
            "seller_id": seller_ids[2],
            "name": "High-Purity Lithium Carbonate",
            "category": "Chemicals",
            "price_per_unit": 35.0,
            "moq": 1000,
            "origin_country": "Germany",
            "available_quantity": 15000,
            "description": "Battery-grade lithium carbonate for electric vehicle battery production."
        },
        {
            "seller_id": seller_ids[2],
            "name": "Industrial Catalyst (Type-X)",
            "category": "Chemicals",
            "price_per_unit": 210.0,
            "moq": 100,
            "origin_country": "Germany",
            "available_quantity": 500,
            "description": "High-performance catalyst for petroleum refining and chemical synthesis."
        },
        {
            "seller_id": seller_ids[2],
            "name": "Titanium Dioxide (TiO2) Pigment",
            "category": "Chemicals",
            "price_per_unit": 28.0,
            "moq": 2000,
            "origin_country": "Germany",
            "available_quantity": 40000,
            "description": "Ultra-fine TiO2 pigment for coatings, plastics, and paper manufacturing."
        },
        {
            "seller_id": seller_ids[2],
            "name": "Pharmaceutical-Grade Isopropanol",
            "category": "Chemicals",
            "price_per_unit": 6.5,
            "moq": 5000,
            "origin_country": "Germany",
            "available_quantity": 100000,
            "description": "99.9% purity IPA solvent for pharmaceutical and semiconductor applications."
        },
        # ── HealthGlobal Systems (USA) ───────────────────────────
        {
            "seller_id": seller_ids[3],
            "name": "Digital X-Ray Imaging System",
            "category": "Medical",
            "price_per_unit": 45000.0,
            "moq": 1,
            "origin_country": "USA",
            "available_quantity": 25,
            "description": "Next-generation digital radiography system for hospitals and clinics."
        },
        {
            "seller_id": seller_ids[3],
            "name": "Surgical Grade Nitrile Gloves",
            "category": "Medical",
            "price_per_unit": 0.08,
            "moq": 100000,
            "origin_country": "Malaysia",
            "available_quantity": 5000000,
            "description": "Powder-free, sterile nitrile gloves for medical and laboratory use."
        },
        {
            "seller_id": seller_ids[3],
            "name": "Portable Ultrasound Scanner (AI-Powered)",
            "category": "Medical",
            "price_per_unit": 18500.0,
            "moq": 1,
            "origin_country": "USA",
            "available_quantity": 50,
            "description": "Handheld AI-assisted ultrasound with cloud diagnostics for point-of-care imaging."
        },
        {
            "seller_id": seller_ids[3],
            "name": "Automated Blood Analyzer (CBC+Diff)",
            "category": "Medical",
            "price_per_unit": 32000.0,
            "moq": 1,
            "origin_country": "USA",
            "available_quantity": 15,
            "description": "High-throughput hematology analyzer with 5-part differential and AI flagging."
        },
        # ── Milano Taste SpA (Italy) ─────────────────────────────
        {
            "seller_id": seller_ids[4],
            "name": "Extra Virgin Olive Oil (Cold Pressed)",
            "category": "Food & Beverage",
            "price_per_unit": 9.2,
            "moq": 500,
            "origin_country": "Italy",
            "available_quantity": 20000,
            "description": "Premium cold-pressed extra virgin olive oil from Tuscan groves."
        },
        {
            "seller_id": seller_ids[4],
            "name": "Artisanal Durum Wheat Pasta",
            "category": "Food & Beverage",
            "price_per_unit": 3.5,
            "moq": 1000,
            "origin_country": "Italy",
            "available_quantity": 30000,
            "description": "Bronze-cut artisanal pasta made from the finest durum wheat semolina."
        },
        {
            "seller_id": seller_ids[4],
            "name": "San Marzano Tomato Conserve (DOP)",
            "category": "Food & Beverage",
            "price_per_unit": 4.8,
            "moq": 2000,
            "origin_country": "Italy",
            "available_quantity": 45000,
            "description": "DOP certified whole peeled San Marzano tomatoes in natural juice."
        },
        {
            "seller_id": seller_ids[4],
            "name": "Truffle-Infused Balsamic Vinegar",
            "category": "Food & Beverage",
            "price_per_unit": 22.0,
            "moq": 200,
            "origin_country": "Italy",
            "available_quantity": 8000,
            "description": "Aged Modena balsamic vinegar infused with Italian black truffle."
        },
        # ── HanTech EV Components (South Korea) ──────────────────
        {
            "seller_id": seller_ids[5],
            "name": "EV Battery Pack (75kWh)",
            "category": "Automotive",
            "price_per_unit": 8200.0,
            "moq": 20,
            "origin_country": "South Korea",
            "available_quantity": 400,
            "description": "High-density lithium-ion battery packs for passenger electric vehicles."
        },
        {
            "seller_id": seller_ids[5],
            "name": "EV Traction Motor (200kW PMSM)",
            "category": "Automotive",
            "price_per_unit": 3400.0,
            "moq": 10,
            "origin_country": "South Korea",
            "available_quantity": 600,
            "description": "Permanent magnet synchronous motor with integrated inverter for EVs."
        },
        {
            "seller_id": seller_ids[5],
            "name": "Battery Management System (BMS) Module",
            "category": "Automotive",
            "price_per_unit": 580.0,
            "moq": 50,
            "origin_country": "South Korea",
            "available_quantity": 2500,
            "description": "Active cell-balancing BMS with thermal monitoring and CAN-FD interface."
        },
        # ── AgroBrasil Exportadora (Brazil) ──────────────────────
        {
            "seller_id": seller_ids[6],
            "name": "Specialty Arabica Green Coffee Beans",
            "category": "Food & Beverage",
            "price_per_unit": 7.5,
            "moq": 2000,
            "origin_country": "Brazil",
            "available_quantity": 80000,
            "description": "Score 85+ single-origin Arabica beans from Minas Gerais micro-lots."
        },
        {
            "seller_id": seller_ids[6],
            "name": "Organic Raw Cane Sugar (ICUMSA 45)",
            "category": "Food & Beverage",
            "price_per_unit": 0.65,
            "moq": 25000,
            "origin_country": "Brazil",
            "available_quantity": 500000,
            "description": "Premium refined organic cane sugar, ICUMSA 45 color rating."
        },
        # ── Nippon Precision Industries (Japan) ──────────────────
        {
            "seller_id": seller_ids[7],
            "name": "CNC Precision Servo Motor (400W)",
            "category": "Electronics",
            "price_per_unit": 620.0,
            "moq": 20,
            "origin_country": "Japan",
            "available_quantity": 1500,
            "description": "High-torque AC servo motor with absolute encoder for CNC machinery."
        },
        {
            "seller_id": seller_ids[7],
            "name": "Industrial SCARA Robot Arm",
            "category": "Electronics",
            "price_per_unit": 14500.0,
            "moq": 2,
            "origin_country": "Japan",
            "available_quantity": 120,
            "description": "4-axis SCARA robot with 0.01mm repeatability for assembly and pick-and-place."
        },
    ]
    
    await db.products.insert_many(products)
    
    print("Seeding completed successfully!")
    print(f"Added {len(sellers)} sellers and {len(buyers)} buyers.")
    print(f"Added {len(products)} products across various categories.")
    print("\n-- Sample Login Credentials --")
    print("  Buyer:  buyer@example.com / password123")
    print("  Seller: seller@example.com / password123")
    print("  All accounts use password: password123")


if __name__ == "__main__":
    asyncio.run(seed_db())
