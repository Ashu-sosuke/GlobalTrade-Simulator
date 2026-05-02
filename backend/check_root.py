import requests

def check_root():
    res = requests.get("http://localhost:8000/")
    print(f"Root: {res.json()}")

if __name__ == "__main__":
    check_root()
