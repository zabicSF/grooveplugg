from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from grooveplug.backend.database import Base, engine
from grooveplug.backend.routers import auth, events

Base.metadata.create_all(bind=engine)

app = FastAPI(title="GroovePLUG API")

origins = [
    "http://localhost:5173",  # Vite frontend
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(events.router)
