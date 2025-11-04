from pydantic import BaseModel, EmailStr

# Input schema for creating a promoter
class PromoterCreate(BaseModel):
    name: str
    email: EmailStr
    password: str


# Output schema (safe to return, no password)
class PromoterOut(BaseModel):
    id: int
    name: str
    email: EmailStr

    class Config:
        orm_mode = True
