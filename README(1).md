# fsd3-mt2 — Campus Facility Complaint Management System

## Requirements
Node.js and MongoDB (local MongoDB service or MongoDB Atlas connection string).

## Setup backend
```bash
cd backend
npm install
# copy .env.example to .env and set MONGO_URI
npm run dev
```
Backend runs at http://localhost:5000.

## Setup frontend (open another terminal)
```bash
cd frontend
npm install
npm run dev
```
Vite prints the frontend URL (usually http://localhost:5173).

Set your student roll number in `frontend/src/App.jsx` footer before submission.
Do not commit `.env` or `node_modules`.

## API
- POST/GET `/api/complaints`
- GET/PUT/DELETE `/api/complaints/:id`
- GET `/api/dashboard`
