from sqlalchemy.orm import Session
from datetime import datetime
from .. import models, schemas

def create_event(db: Session, event: schemas.EventCreate):
    db_event = models.Event(**event.dict())
    db.add(db_event)
    db.commit()
    db.refresh(db_event)
    return db_event

def get_events_by_province(db: Session, province: str):
    now = datetime.utcnow()
    return (
        db.query(models.Event)
        .filter(models.Event.province == province)
        .filter(models.Event.start_date <= now)
        .filter(models.Event.end_date >= now)
        .all()
    )
