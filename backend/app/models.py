from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Text
from sqlalchemy.orm import relationship
from datetime import datetime
from .database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    # Establish a relationship with the Application model
    applications = relationship("Application", back_populates="owner")

class Application(Base):
    __tablename__ = "applications"

    id = Column(Integer, primary_key=True, index=True)
    company_name = Column(String, index=True, nullable=False)
    position_title = Column(String, nullable=False)
    status = Column(String, default="Applied", index=True)
    date_applied = Column(DateTime, default=datetime.utcnow)
    job_link = Column(String, nullable=True)
    notes = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Foreign key linking to the User table
    user_id = Column(Integer, ForeignKey("users.id"))
    
    # Establish a relationship with the User model
    owner = relationship("User", back_populates="applications")