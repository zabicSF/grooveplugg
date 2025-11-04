from pydantic import BaseModel
from datetime import datetime
from typing import Optional

class EventBase(BaseModel):
    title: str
    description: Optional[str]
    location: Optional[str]
    date: Optional[datetime]
    is_premium: Optional[bool] = False

class EventCreate(EventBase):
    pass

class EventResponse(EventBase):
    id: int
    image_url: Optional[str]
    owner_id: int

    class Config:
        orm_mode = True
