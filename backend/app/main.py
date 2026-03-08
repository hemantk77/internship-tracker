from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from . import models
from .database import engine
from .routers import auth, applications

# Initialize database tables
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Internship Tracker API")

# Setup CORS to allow the React frontend (port 5173) to communicate with this API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include the routers
app.include_router(auth.router)
app.include_router(applications.router)

@app.get("/")
def read_root():
    return {"message": "Welcome to the Internship Tracker API!"}

@app.get("/health")
def health_check():
    return {"status": "ok", "message": "Backend is running and database is connected!"}