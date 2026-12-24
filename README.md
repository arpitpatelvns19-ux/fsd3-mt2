# Campus Event Registration System

Full-stack MT2 practical project built with React (Vite), Node.js, Express, MongoDB and Mongoose.


## 🌐 Live Demo

The Campus Event Registration System is deployed and accessible online.

**Live Website:** https://campus-event-frontend-8h4j.onrender.com/


## Features
- Dashboard with event and registration totals
- Add, list, search and delete events
- Register students for available events
- List registrations with populated event details
- Validation for required fields, existing events and duplicate student/event registrations
- Responsive interface

## Requirements
- Node.js 18+
- MongoDB local instance or MongoDB Atlas connection string

## Setup

### 1. Backend
```bash
cd backend
npm install
```
Copy `.env.example` to `.env` and set `MONGO_URI`:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/CampusEventDB
CLIENT_URL=http://localhost:5173
```
Start the API:
```bash
npm run dev
```
API runs at `http://localhost:5000`.

### 2. Frontend
Open another terminal:
```bash
cd frontend
npm install
```
Copy `frontend/.env.example` to `frontend/.env` (default API URL is already suitable):
```env
VITE_API_URL=http://localhost:5000/api
```
Start Vite:
```bash
npm run dev
```
Open the URL printed by Vite (normally `http://localhost:5173`).

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/events` | Create event |
| GET | `/api/events` | List events; optional `?search=title` |
| DELETE | `/api/events/:id` | Delete event |
| POST | `/api/registrations` | Register student |
| GET | `/api/registrations` | List registrations with event details |
| GET | `/api/dashboard` | Dashboard totals |
| GET | `/api/health` | API health |

## MongoDB
Database: `CampusEventDB`; collections: `events` and `registrations`. Both schemas use timestamps.

## GitHub submission
Create/use the repository `fsd3-mt2`, then from this project root:
```bash
git init
git add .
git commit -m "Build campus event registration system"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/fsd3-mt2.git
git push -u origin main
```
Do not commit `.env` files or `node_modules`. Add your actual GitHub URL to the quiz form.
