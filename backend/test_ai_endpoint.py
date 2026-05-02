import requests

def test_ai():
    # 1. Login
    login_res = requests.post("http://localhost:8000/api/auth/login", json={
        "email": "seller@example.com",
        "password": "password123"
    })
    token = login_res.json()["access_token"]
    
    # 2. Test AI negotiate
    ai_res = requests.post(
        "http://localhost:8000/api/ai/negotiate",
        headers={"Authorization": f"Bearer {token}"},
        json={
            "buyer_offer": 50,
            "seller_price": 100
        }
    )
    
    print(f"AI Status: {ai_res.status_code}")
    if ai_res.status_code == 200:
        print("AI Response:", ai_res.json())
    else:
        print("AI Error:", ai_res.text)

if __name__ == "__main__":
    test_ai()
