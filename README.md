# Secure AI Services Platform

A full-stack secure AI platform built using FastAPI, React, PostgreSQL, JWT authentication, and Docker Compose.

---

## Features

- JWT Authentication
- Protected API Routes
- User Registration & Login
- Password Hashing with bcrypt
- Account Lockout Mechanism
- PostgreSQL Database Integration
- Request Audit Logging
- React Frontend Dashboard
- Dockerized Full Stack Deployment

---

## Tech Stack

### Backend
- Python
- FastAPI
- SQLAlchemy
- PostgreSQL
- JWT
- Docker

### Frontend
- React.js
- Axios
- React Router

---

## Project Architecture

```text
Frontend (React)
       ↓
FastAPI Backend
       ↓
PostgreSQL Database
```

---

## Docker Setup

Run the full application:

```bash
docker compose up --build
```

Frontend:

```text
http://localhost:3000
```

Backend Docs:

```text
http://localhost:8000/docs
```

---

## API Endpoints

### Authentication

- POST `/auth/register`
- POST `/auth/login`

### AI APIs

- GET `/ai/predict`

---

## Security Features

- JWT-based authentication
- Password hashing
- Protected API routes
- Request auditing
- Account lockout after failed attempts

---

## Screenshots

Add screenshots here later.

---

## Future Improvements

- OpenAI Integration
- AI Chatbot
- Admin Dashboard
- Tailwind UI
- Kubernetes Deployment

---

## Author

Janarthan
