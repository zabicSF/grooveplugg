from grooveplug.backend.database import Base, engine
from grooveplug.backend.models.user import User
from grooveplug.backend.models.event import Event

print("Creating database tables...")
Base.metadata.create_all(bind=engine)
print("Database tables created!")
