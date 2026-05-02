from fastapi import APIRouter, HTTPException, status, Depends
from models.user import UserCreate, UserLogin, UserResponse
from core.security import get_password_hash, verify_password, create_access_token
from database import get_db
from bson import ObjectId
from core.deps import get_current_user

router = APIRouter()

@router.post("/register", response_model=UserResponse)
async def register(user: UserCreate):
    db = get_db()
    
    # Check if user exists
    existing_user = await db["users"].find_one({"email": user.email})
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
        
    user_dict = user.dict()
    user_dict["password"] = get_password_hash(user.password)
    
    result = await db["users"].insert_one(user_dict)
    
    user_dict["id"] = str(result.inserted_id)
    return user_dict

@router.post("/login")
async def login(user_login: UserLogin):
    db = get_db()
    
    user = await db["users"].find_one({"email": user_login.email})
    if not user or not verify_password(user_login.password, user["password"]):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
        
    access_token = create_access_token(data={"sub": str(user["_id"]), "role": user["role"]})
    return {"access_token": access_token, "token_type": "bearer", "user": {
        "id": str(user["_id"]),
        "email": user["email"],
        "role": user["role"],
        "company_name": user["company_name"]
    }}

@router.get("/me", response_model=UserResponse)
async def get_me(current_user: dict = Depends(get_current_user)):
    return current_user
