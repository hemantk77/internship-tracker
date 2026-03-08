from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional

from .. import models, schemas, database
from .auth import get_current_user

router = APIRouter(prefix="/applications", tags=["Applications"])

@router.post("/", response_model=schemas.ApplicationResponse)
def create_application(
    application: schemas.ApplicationCreate, 
    db: Session = Depends(database.get_db), 
    current_user: models.User = Depends(get_current_user)
):
    """Create a new internship application for the logged-in user"""
    new_app = models.Application(**application.dict(), user_id=current_user.id)
    db.add(new_app)
    db.commit()
    db.refresh(new_app)
    return new_app

@router.get("/", response_model=List[schemas.ApplicationResponse])
def get_applications(
    search: Optional[str] = None, 
    status: Optional[str] = None,
    db: Session = Depends(database.get_db), 
    current_user: models.User = Depends(get_current_user)
):
    """Retrieve all applications belonging to the current user with optional filtering"""
    query = db.query(models.Application).filter(models.Application.user_id == current_user.id)
    
    if search:
        query = query.filter(models.Application.company_name.ilike(f"%{search}%"))
    
    if status:
        query = query.filter(models.Application.status == status)
        
    return query.all()

@router.get("/summary")
def get_application_summary(
    db: Session = Depends(database.get_db), 
    current_user: models.User = Depends(get_current_user)
):
    """Returns a count of applications grouped by their status for the dashboard"""
    apps = db.query(models.Application).filter(models.Application.user_id == current_user.id).all()
    
    summary = {
        "total": len(apps),
        "Applied": 0,
        "Interviewing": 0,
        "Offered": 0,
        "Rejected": 0
    }
    
    for app in apps:
        if app.status in summary:
            summary[app.status] += 1
        else:
            # Handle custom statuses if any
            summary[app.status] = summary.get(app.status, 0) + 1
            
    return summary

@router.delete("/{id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_application(
    id: int, 
    db: Session = Depends(database.get_db), 
    current_user: models.User = Depends(get_current_user)
):
    """Delete a specific application if the current user owns it"""
    app_query = db.query(models.Application).filter(models.Application.id == id)
    application = app_query.first()
    
    if not application:
        raise HTTPException(status_code=404, detail="Application not found")
        
    if application.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to delete this application")
        
    app_query.delete(synchronize_session=False)
    db.commit()
    return None