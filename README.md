# Full-Stack To-Do App (React + Express.js)

This is a simple full-stack To-Do list app built for **SED-312 Lab 7**. It connects a React frontend to an Express.js backend using a REST API.

## What It Does
- Shows all your To-Do items.
- Lets you add new tasks (and blocks duplicate tasks with a `409 Conflict` error).
- Lets you mark tasks as completed or undo them.
- Lets you delete tasks.

## Folder Structure
- `backend/` – Express.js server running on port `5000` (uses an in-memory array to store tasks).
- `frontend/` – React app running on port `3000` (uses Axios to talk to the backend).

## How to Run
Open two terminals:

1. **Start the backend:**
   ```bash
   cd backend
   npm install
   node server.js
