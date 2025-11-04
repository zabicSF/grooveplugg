from grooveplug.backend.models.user import User
from grooveplug.backend.database import Base, engine

Base.metadata.create_all(bind=engine)
print("Database tables created!")
