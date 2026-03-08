from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime

# ==========================
# USER SCHEMAS
# ==========================

# What we expect from the frontend when a user registers
class UserCreate(BaseModel):
    email: EmailStr
    password: str

# What we send back to the frontend (Notice: NO password here!)
class UserResponse(BaseModel):
    id: int
    email: EmailStr
    created_at: datetime

    # This tells Pydantic to read the data even if it's an SQLAlchemy object
    class Config:
        from_attributes = True


# ==========================
# TOKEN SCHEMAS (For Login)
# ==========================
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None


# ==========================
# APPLICATION SCHEMAS
# ==========================
class ApplicationBase(BaseModel):
    company_name: str
    position_title: str
    status: Optional[str] = "Applied"
    job_link: Optional[str] = None
    notes: Optional[str] = None

# What we expect when creating an application (inherits from Base)
class ApplicationCreate(ApplicationBase):
    pass

# What we send back to the frontend when listing applications
class ApplicationResponse(ApplicationBase):
    id: int
    user_id: int
    date_applied: datetime
    created_at: datetime

    class Config:
        from_attributes = True