# InternTrack – Internship Application Tracker

## Overview

InternTrack is a full-stack web application that helps users **track and manage their job and internship applications** in one place.

Users can add, edit, delete, and monitor their applications through a simple dashboard. The application also provides search and filtering features to make it easy to organize and review job applications.

This project was built as part of a **full-stack internship assignment** to demonstrate backend architecture, API design, and frontend integration.

---

# Tech Stack

### Frontend

* React (Vite)
* TailwindCSS
* Axios
* React Router

### Backend

* FastAPI
* SQLAlchemy ORM
* Pydantic
* JWT Authentication

### Database

* PostgreSQL

---

# Features

### User Authentication

* User registration
* User login
* JWT token authentication
* Protected routes

Each user can only access **their own applications**.

---

### Application Management

Users can:

* Create an application
* Edit an existing application
* Delete an application
* View all applications

Each application stores:

* Company Name
* Position Title
* Application Status
* Date Applied
* Job Link
* Notes

Supported statuses:

* Applied
* Interviewing
* Rejected
* Offered

---

### Dashboard

The dashboard displays:

* Total number of applications
* Count by status
* Recent applications
* Overview of active opportunities

---

### Search & Filter

Users can:

* Search applications by **company name or role**
* Filter applications by **status**

---

# Project Structure

```
interntrack/
│
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── database.py
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── routers/
│   │   ├── auth/
│   │   └── core/
│   │
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
└── README.md
```

---

# Installation & Setup

## 1. Clone the Repository

```bash
git clone https://github.com/your-username/interntrack.git
cd interntrack
```

---

# Backend Setup (FastAPI)

### 1. Navigate to backend

```bash
cd backend
```

### 2. Create a virtual environment

```bash
python -m venv venv
```

### 3. Activate the environment

Windows:

```bash
venv\Scripts\activate
```

Mac/Linux:

```bash
source venv/bin/activate
```

---

### 4. Install dependencies

```bash
pip install -r requirements.txt
```

---

### 5. Configure environment variables

Create a `.env` file in the backend folder.

Example:

```
DATABASE_URL=postgresql://username:password@localhost:5432/interntrack
SECRET_KEY=your_secret_key
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=60
```

---

### 6. Run the backend server

```bash
uvicorn app.main:app --reload
```

Backend will run at:

```
http://localhost:8000
```

API documentation is available at:

```
http://localhost:8000/docs
```

---

# Database Setup (PostgreSQL)

1. Install PostgreSQL if not already installed.

2. Create a database:

```sql
CREATE DATABASE interntrack;
```

3. Update the `.env` file with your database credentials.

Example:

```
DATABASE_URL=postgresql://postgres:password@localhost:5432/interntrack
```

4. Run the backend server to initialize tables.

---

# Frontend Setup (React)

### 1. Navigate to frontend

```bash
cd frontend
```

---

### 2. Install dependencies

```bash
npm install
```

---

### 3. Run the frontend

```bash
npm run dev
```

Frontend will run at:

```
http://localhost:5173
```

---

# API Endpoints

### Authentication

| Method | Endpoint       | Description       |
| ------ | -------------- | ----------------- |
| POST   | /auth/register | Register new user |
| POST   | /auth/login    | Login user        |

---

### Applications

| Method | Endpoint           | Description           |
| ------ | ------------------ | --------------------- |
| GET    | /applications      | Get user applications |
| POST   | /applications      | Create application    |
| PUT    | /applications/{id} | Update application    |
| DELETE | /applications/{id} | Delete application    |

---

### Dashboard

| Method | Endpoint           |
| ------ | ------------------ |
| GET    | /dashboard/summary |

Returns summary statistics of applications.

---

# Known Limitations

* UI design is simplified for the assignment.
* No email notifications for follow-ups.
* No pagination implemented yet.

---

# Future Improvements

If given more time, the following improvements could be added:

* Dark mode support
* Analytics charts for application statuses
* Pagination for large datasets
* Email reminders for follow-ups
* Activity log for application updates

---

# Screenshots

Add screenshots of:

* Dashboard
* Application list
* Add application form
* Authentication pages

---

# Author

Hemant
Software Engineering Student
