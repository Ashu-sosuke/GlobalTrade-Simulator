import requests
try:
    res = requests.get("http://localhost:8001/")
    print(f"Root 8001: {res.json()}")
except Exception as e:
    print(f"Error: {e}")
