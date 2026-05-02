import requests

def test_dashboard():
    # Login
    login_res = requests.post("http://localhost:8000/api/auth/login", json={
        "email": "seller@example.com",
        "password": "password123"
    })
    
    if login_res.status_code != 200:
        print(f"Login failed: {login_res.text}")
        return
        
    token = login_res.json()["access_token"]
    print(f"Token: {token[:20]}...")
    
    # Fetch dashboard
    dash_res = requests.get("http://localhost:8000/api/seller/dashboard", headers={
        "Authorization": f"Bearer {token}"
    })
    
    print(f"Dashboard Status: {dash_res.status_code}")
    if dash_res.status_code == 200:
        print("Dashboard loaded successfully!")
        # print(dash_res.json())
    else:
        print(f"Dashboard Error: {dash_res.text}")

if __name__ == "__main__":
    test_dashboard()
