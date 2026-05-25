# CLAUDE.md — Task Manager App Project Memory

This file is the single source of truth for Claude Code. Update it whenever the project evolves.

---

## Project Overview

**Name:** Task Manager App  
**Stack:** MERN (MongoDB Atlas + Express + React + Node.js)  
**Guide:** Vibe Coding Practice Task Guide (VibeCoding_TaskManager_Guide.pdf)  
**Started:** 2026-05-25  
**Owner:** Devan (devan@techmindsllc.com)

---

## Architecture

```
task-manager-app-/
├── server/                   # Node.js + Express backend (port 5001)
│   ├── models/Task.js        # Mongoose schema
│   ├── routes/tasks.js       # REST API routes
│   ├── middleware/           # (reserved for future middleware)
│   ├── index.js              # Express entry point
│   ├── package.json
│   └── .env                  # MONGODB_URI, PORT (not committed)
├── client/                   # React + Vite frontend (port 5173)
│   ├── src/
│   │   ├── services/api.js   # Axios API calls
│   │   ├── components/
│   │   │   ├── Header.jsx    # App header with task count
│   │   │   ├── TaskForm.jsx  # Add task form
│   │   │   ├── TaskCard.jsx  # Individual task card
│   │   │   └── TaskList.jsx  # Task list container
│   │   ├── App.jsx           # Root component, state management
│   │   ├── App.css           # All component styles
│   │   └── index.css         # Global reset/body styles
│   ├── vite.config.js        # Proxy: /api → http://localhost:5000
│   └── index.html
├── package.json              # Root — concurrently runs both servers
├── .env.example              # Template for server/.env
├── CLAUDE.md                 # This file
├── README.md
└── .gitignore
```

---

## Running the App

### Prerequisites
- Node.js v18+
- MongoDB Atlas account with a cluster and database user

### Setup (first time)
```bash
# 1. Install all dependencies
npm run install:all

# 2. Set up MongoDB connection
cp .env.example server/.env
# Edit server/.env — replace MONGODB_URI placeholder with your Atlas connection string
```

### Development
```bash
# Run both servers simultaneously (from project root)
npm run dev

# Or separately:
npm run server    # Backend on http://localhost:5001
npm run client    # Frontend on http://localhost:5173
```

---

## MongoDB Atlas Setup (Step 2 in guide)

1. Go to cloud.mongodb.com → Build a Database → FREE tier (M0)
2. Cluster name: `TaskManagerCluster`
3. **Security → Database Access → Add New Database User**
   - Username: `taskadmin`
   - Password: (create strong password — save it!)
   - Role: Read and write to any database
4. **Security → Network Access → Add IP Address → Allow Access From Anywhere** (0.0.0.0/0)
5. **Database → Connect → Connect your application** → Node.js v5.5+
6. Copy connection string → paste into `server/.env` as `MONGODB_URI`

Connection string format:
```
MONGODB_URI=mongodb+srv://taskadmin:<password>@taskmanagercluster.xxxxx.mongodb.net/devandb?retryWrites=true&w=majority
```

---

## API Endpoints

| Method | Endpoint                  | Description              |
|--------|---------------------------|--------------------------|
| GET    | /api/health               | Health check             |
| GET    | /api/tasks                | Get all tasks (desc)     |
| GET    | /api/tasks/:id            | Get single task          |
| POST   | /api/tasks                | Create task              |
| PUT    | /api/tasks/:id            | Update task              |
| DELETE | /api/tasks/:id            | Delete task              |
| PATCH  | /api/tasks/:id/toggle     | Toggle completed status  |

---

## Task Model (MongoDB)

```js
{
  title:       String, required, max 200 chars
  description: String, optional, max 1000 chars
  completed:   Boolean, default false
  priority:    "low" | "medium" | "high", default "medium"
  dueDate:     Date, optional
  createdAt:   Date (auto — timestamps)
  updatedAt:   Date (auto — timestamps)
}
```

---

## Features Implemented

- [x] Create tasks with title, description, priority
- [x] View all tasks sorted by newest first
- [x] Toggle task complete/incomplete
- [x] Delete tasks
- [x] Filter: All / Active / Completed
- [x] Real-time search by title
- [x] Overdue task badge (dueDate past today + not completed)
- [x] Priority color badges (green=low, orange=medium, red=high)
- [x] Form validation (title required)
- [x] Error banner with dismiss
- [x] Loading state while fetching

---

## Bonus Challenges (from guide — not yet implemented)

- [ ] **Due Dates UI** — dueDate field in TaskForm + overdue sorting (model field exists)
- [ ] **Pagination** — page/limit query params on GET /api/tasks, Previous/Next buttons
- [ ] **Dark Mode** — CSS custom properties toggle, persist in localStorage
- [ ] **Professional README** — full API docs, screenshots, setup instructions

---

## Git Workflow

- Main branch: `main`
- Feature branches: `feature/<name>`
- Commit convention: `feat:`, `fix:`, `chore:`, `docs:`
- Never commit `server/.env` (it's in .gitignore)

---

## Troubleshooting

| Problem | Fix |
|---|---|
| MongoDB connection refused | Update `MONGODB_URI` in `server/.env` with real Atlas string |
| CORS error | Verify `server/index.js` CORS origin matches frontend port (5173) |
| Port in use | Change `PORT` in `server/.env` (macOS uses 5000 for AirPlay — use 5001) |
| Tasks disappear on refresh | Check MongoDB connection; confirm `useEffect` calls `fetchTasks` on mount |
| API returns 404 | Confirm routes registered in `server/index.js` |

---

## Change Log

| Date       | Change |
|------------|--------|
| 2026-05-25 | Initial full-stack scaffold: backend (Express/Mongoose), frontend (React/Vite), all components, API service, proxy config, CSS |
| 2026-05-25 | Changed MongoDB database name to `devandb` in server/.env, .env.example, and CLAUDE.md |
