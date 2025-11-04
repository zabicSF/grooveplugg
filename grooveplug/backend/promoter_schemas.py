from typing import Optional
from pydantic import BaseModel, EmailStr

class PromoterBase(BaseModel):
    name: str
    email: EmailStr
    phone: str
    bio: Optional[str] = None

class PromoterCreate(PromoterBase):
    password: str
