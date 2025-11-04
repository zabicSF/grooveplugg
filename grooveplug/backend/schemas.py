# grooveplug/backend/schemas.py
from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime

# ----------------- User Schemas -----------------
class UserCreate(BaseModel):
    email: EmailStr
    password: str
    full_name: Optional[str] = None

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(BaseModel):
    id: int
    email: EmailStr
    full_name: Optional[str]

    class Config:
        # Pydantic v2: use from_attributes True instead of orm_mode
        from_attributes = True


# ----------------- Token Schemas -----------------
class Token(BaseModel):
    access_token: str
    token_type: str


# ----------------- Event Schemas -----------------
class EventBase(BaseModel):
    title: str
    description: Optional[str] = None
    location: Optional[str] = None
    date: datetime
    genre: Optional[str] = None
    price: Optional[float] = 0.0
    dress_code: Optional[str] = None
    crowd: Optional[str] = None

class EventCreate(EventBase):
    pass

class EventResponse(EventBase):
    id: int
    promoter_id: int
    created_at: datetime

    class Config:
        from_attributes = True
