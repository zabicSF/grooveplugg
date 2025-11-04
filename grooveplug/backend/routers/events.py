from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from sqlalchemy.orm import Session
from grooveplug.backend.schemas.event import EventCreate, EventResponse
from grooveplug.backend.models.event import Event
from grooveplug.backend.database import get_db
from grooveplug.backend.utils.auth import get_current_user
from grooveplug.backend.utils.helper import upload_to_s3
from typing import List

router = APIRouter(prefix="/events", tags=["Events"])

@router.post("/", response_model=EventResponse)
def create_event(
    event: EventCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    new_event = Event(**event.dict(), owner_id=current_user.id)
    db.add(new_event)
    db.commit()
    db.refresh(new_event)
    return new_event

@router.post("/upload-image/{event_id}", response_model=EventResponse)
def upload_event_image(
    event_id: int,
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    db_event = db.query(Event).filter(Event.id == event_id, Event.owner_id == current_user.id).first()
    if not db_event:
        raise HTTPException(status_code=404, detail="Event not found or not yours")

    image_url = upload_to_s3(file)
    db_event.image_url = image_url
    db.commit()
    db.refresh(db_event)
    return db_event

@router.get("/", response_model=List[EventResponse])
def get_all_events(db: Session = Depends(get_db)):
    return db.query(Event).order_by(Event.date.desc()).all()
