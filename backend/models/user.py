from pydantic import BaseModel, Field
from typing import Optional

class UserCreate(BaseModel):
    email: str
    password: str
    role: str # "buyer" or "seller"
    company_name: str
    country: str
    business_type: str
    certifications: Optional[str] = None
    year_established: Optional[int] = None

class UserLogin(BaseModel):
    email: str
    password: str

class UserResponse(BaseModel):
    id: str
    email: str
    role: str
    company_name: str
    country: str
    business_type: str
