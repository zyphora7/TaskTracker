# Task Tracker - MERN Stack

A task management web app built with MongoDB, Express, React, and Node.js.

## Features
- Create, Read, Update, Delete tasks
- Filter by status and priority
- Search tasks
- Mark tasks as complete
- Due date with overdue warning
- Responsive design

## Project Structure

```
task-tracker/
├── backend/
│   ├── server.js        # Express server + routes + MongoDB
│   ├── package.json
│   └── .env.example
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── App.js       # Main component
    │   ├── App.css      # Styles
    │   ├── TaskForm.js  # Add/Edit form
    │   ├── TaskCard.js  # Task display
    │   └── index.js
    └── package.json
```

## Setup

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env and add your MongoDB URI
npm run dev
```

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env
# Edit .env and set REACT_APP_API_URL
npm start
```

Open http://localhost:3000

## API Endpoints

| Method | URL | Description |
|--------|-----|-------------|
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks/:id | Get one task |
| POST | /api/tasks | Create task |
| PUT | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |

## Deployment

- Backend: Deploy to Render.com
  - Build: `npm install`
  - Start: `node server.js`
  - Add MONGO_URI in environment variables

- Frontend: Deploy to Vercel
  - Root directory: `frontend`
  - Add REACT_APP_API_URL pointing to your Render backend URL
