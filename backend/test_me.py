import requests

def test_me():
    # Login
    login_res = requests.post("http://localhost:8000/api/auth/login", json={
        "email": "seller@example.com",
        "password": "password123"
    })
    
    if login_res.status_code != 200:
        print(f"Login failed: {login_res.text}")
        return
        
    token = login_res.json()["access_token"]
    print(f"Token acquired.")
    
    # Fetch /me
    me_res = requests.get("http://localhost:8000/api/auth/me", headers={
        "Authorization": f"Bearer {token}"
    })
    
    print(f"Me Status: {me_res.status_code}")
    if me_res.status_code == 200:
        print(f"User: {me_res.json()['email']} ({me_res.json()['role']})")
    else:
        print(f"Me Error: {me_res.text}")

if __name__ == "__main__":
    test_me()
