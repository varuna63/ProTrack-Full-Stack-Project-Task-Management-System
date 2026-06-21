# ⚡ ProTrack — Full-Stack Project & Task Management (MySQL Edition)

A professional-grade SPA built with Node.js + Express + MySQL + Vanilla JS.

---

## 📁 Project Structure

```
protrack/
├── database.sql              ← Run this first in MySQL
├── server.js                 ← Express entry point (Port 3000)
├── seed.js                   ← Demo data seeder
├── .env                      ← DB credentials & JWT secret
├── package.json
│
├── db/
│   └── database.js           ← MySQL connection pool
├── middleware/
│   └── auth.js               ← JWT authentication
├── routes/
│   ├── auth.js               ← Register, Login, Profile
│   ├── projects.js           ← Project CRUD
│   ├── tasks.js              ← Task CRUD + comments
│   ├── dashboard.js          ← Stats, charts, activity
│   └── teams.js              ← Team management
│
└── public/                   ← SPA frontend (served as static)
    ├── index.html
    ├── css/styles.css
    └── js/
        ├── app.js            ← API helper, routing, modal, toast
        ├── auth.js           ← Login / Register forms
        ├── dashboard.js      ← KPI cards + Chart.js charts
        ├── projects.js       ← Project cards + CRUD
        ├── tasks.js          ← Task table + Kanban drag-and-drop
        └── teams.js          ← Team grid + Activity log
```

---

## 🚀 Quick Start

### Step 1 — MySQL setup

```bash
mysql -u root -p < database.sql
```

This creates the `protrack` database, all 6 tables, and 8 indexes.

### Step 2 — Configure environment

Edit `.env` with your MySQL credentials:

```
PORT=3000
JWT_SECRET=change_this_in_production

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password_here
DB_NAME=protrack
```

### Step 3 — Install & run

```bash
npm install
npm run seed      # optional: loads demo data
npm run dev       # nodemon (auto-reload)
# OR
npm start         # plain node
```

Open **http://localhost:3000**

---

## 🔑 Demo Credentials (after seeding)

| Role   | Email                      | Password  |
|--------|----------------------------|-----------|
| Admin  | yashwanth@protrack.com     | admin123  |
| Member | priya@protrack.com         | pass123   |
| Member | arjun@protrack.com         | pass123   |

---

## ✨ Features

| Feature | Details |
|---|---|
| Auth | JWT login/register, 7-day tokens, bcrypt passwords |
| Dashboard | KPI cards, Doughnut/Bar/Horizontal charts (Chart.js v4) |
| Projects | Create/Edit/Delete, color picker, deadline, progress bar |
| Tasks | Full CRUD, filter by project/status/priority, comments |
| Kanban | Drag-and-drop across 4 columns, per-project filter |
| Team | Member grid, project assignments, add/remove members |
| Activity | Full audit log with time-ago formatting |
| Search | Debounced global search across projects & tasks |

---

## 🗄️ API Endpoints (25 total)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register |
| POST | /api/auth/login | Login → JWT |
| GET | /api/auth/me | Current user |
| PUT | /api/auth/profile | Update profile |
| GET | /api/projects | List projects |
| GET | /api/projects/:id | Get project |
| POST | /api/projects | Create project |
| PUT | /api/projects/:id | Update project |
| DELETE | /api/projects/:id | Delete project |
| GET | /api/projects/:id/stats | Project stats |
| GET | /api/tasks | List tasks |
| GET | /api/tasks/:id | Get task + comments |
| POST | /api/tasks | Create task |
| PUT | /api/tasks/:id | Update task |
| PATCH | /api/tasks/:id/status | Update status (Kanban) |
| DELETE | /api/tasks/:id | Delete task |
| POST | /api/tasks/:id/comments | Add comment |
| GET | /api/dashboard/stats | KPI stats |
| GET | /api/dashboard/charts | Chart data |
| GET | /api/dashboard/activity | Activity feed |
| GET | /api/teams | Team members |
| GET | /api/teams/users | All users |
| POST | /api/teams | Add member |
| DELETE | /api/teams/:id | Remove member |
| GET | /api/health | Health check |

---

## 🛠️ Tech Stack

**Backend:** Node.js, Express.js, mysql2, jsonwebtoken, bcryptjs, dotenv, cors  
**Frontend:** Vanilla JS (ES6 SPA), Chart.js v4, CSS3 (dark theme + glassmorphism)  
**Database:** MySQL 8+ (replaces sql.js/SQLite from the original spec)
