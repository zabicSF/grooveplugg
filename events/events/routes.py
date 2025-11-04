# grooveplug_backend/events/routes.py
from fastapi import APIRouter, Depends, Form, UploadFile, File, HTTPException
from fastapi.responses import JSONResponse
from sqlalchemy.orm import Session
from grooveplug_backend import models, schemas
from grooveplug_backend.database import get_db
from grooveplug_backend.auth import get_current_user
import shutil, os
from datetime import datetime

router = APIRouter(prefix="/events", tags=["Events"])

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/create")
async def create_event(
    title: str = Form(...),
    description: str = Form(""),
    location: str = Form(...),
    date: str = Form(...),
    is_premium: bool = Form(False),
    image: UploadFile = File(None),
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    try:
        image_path = None
        if image:
            filename = f"{datetime.utcnow().timestamp()}_{image.filename}"
            image_path = os.path.join(UPLOAD_DIR, filename)
            with open(image_path, "wb") as buffer:
                shutil.copyfileobj(image.file, buffer)

        new_event = models.Event(
            title=title,
            description=description,
            location=location,
            date=date,
            is_premium=is_premium,
            image_url=image_path,
            user_id=current_user.id,
        )
        db.add(new_event)
        db.commit()
        db.refresh(new_event)

        return JSONResponse(
            status_code=200,
            content={
                "message": "Event created successfully",
                "event": {
                    "id": new_event.id,
                    "title": new_event.title,
                    "image": new_event.image_url,
                },
            },
        )
    except Exception as e:
        print("Error:", e)
        raise HTTPException(status_code=500, detail=str(e))
