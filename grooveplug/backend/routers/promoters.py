from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from .. import models, schemas, utils
from ..database import get_db

router = APIRouter()

@router.post("/register", response_model=schemas.PromoterOut)
def register_promoter(promoter: schemas.PromoterCreate, db: Session = Depends(get_db)):
    existing = db.query(models.Promoter).filter_by(email=promoter.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")

    hashed_pw = utils.hash_password(promoter.password)
    new_promoter = models.Promoter(
        name=promoter.name,
        email=promoter.email,
        password=hashed_pw
    )

    db.add(new_promoter)
    db.commit()
    db.refresh(new_promoter)

    return new_promoter
