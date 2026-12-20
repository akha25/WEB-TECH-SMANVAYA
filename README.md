# 🌿 Samanvaya (समन्वय) — Holistic Health & Wellness Platform

[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/Node.js-v18%2B-green.svg)](https://nodejs.org/)
[![React Version](https://img.shields.io/badge/React-18-blue.svg)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.x-purple.svg)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.x-38bdf8.svg)](https://tailwindcss.com/)
[![Sequelize](https://img.shields.io/badge/Sequelize-ORM-52b0e7.svg)](https://sequelize.org/)
[![SQLite](https://img.shields.io/badge/SQLite-3-003B57.svg)](https://www.sqlite.org/)

**Samanvaya** (Sanskrit for *Coordination* / *Harmony*) is a modern, full-stack health, fitness, and mental wellness tracking web application. It unifies daily biometric vitals, nutritional macronutrient tracking, custom workout management, guided mindfulness/yoga, community discussion feeds, a volunteer care-request system, and role-based administrative governance into a single responsive portal.

---

## 📸 Key Features & Capabilities

- 🔐 **Authentication & Role-Based Access Control (RBAC)**
  - Secure registration, login, and JWT-authenticated sessions with `bcryptjs` password hashing.
  - Three distinct permission tiers: `user`, `volunteer`, and `admin`.
- 📊 **Interactive Health Dashboard & Vitals Tracking**
  - Daily step counter, water intake (Liters), sleep tracker (Hours), and active calories burned.
  - Animated circular progress gauges and biometric target tracking.
- 🥗 **Nutrition & Macronutrient Planner**
  - Granular meal logging (Breakfast, Lunch, Dinner, Snacks) with calories, protein, carbohydrates, and fats calculation.
- 🏋️ **Workout Builder & Exercise Logger**
  - Exercise library with category filters, multi-set recording, repetition tracking, and duration logs.
- 🧘 **Mindfulness & Yoga Suite**
  - Rhythmic guided breathing visualizer, meditation session timers, and interactive SVG yoga posture guides.
- 💬 **Community Feed & Gamification**
  - Social wellness feed for sharing milestones and workout achievements with interactive reactions.
  - Achievement badge system rewarding consistency.
- 🤝 **Volunteer Support Desk**
  - User support ticketing system where community volunteers and admins can review and resolve health assistance requests.
- 🛡️ **Admin Governance & Telemetry**
  - System-wide user directory management, role upgrades/downgrades, and analytics.
- 🎨 **Modern Visual Aesthetics**
  - Fluid micro-animations with **Framer Motion**, dynamic **Particle Backgrounds**, custom SVG visualizers, and seamless Dark/Light theme switching.

---

## 🛠️ Architecture & Tech Stack

Samanvaya is engineered with a **decoupled 3-tier client-server architecture**:

```
[ Frontend (React 18 + Vite) ] 
             │
             │ HTTPS / REST JSON (JWT Bearer Auth)
             ▼
[ Backend API (Node.js + Express 5) ] 
             │
             │ Sequelize ORM Interface
             ▼
[ Database (SQLite3 Relational Engine) ]
```

### Frontend
- **Framework:** [React 18](https://react.dev/) with [Vite](https://vitejs.dev/)
- **Routing:** [React Router v6](https://reactrouter.com/) (with protected route guards)
- **Styling:** [TailwindCSS](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/) & Custom Canvas Particles
- **State Management:** React Context API (`AuthContext`, `ThemeContext`)
- **Icons & Visuals:** Lucide React, Custom SVG Illustrations (`YogaSVG`, `HealthConnectSVG`)

### Backend
- **Runtime:** [Node.js](https://nodejs.org/) (v18+)
- **Server Framework:** [Express.js](https://expressjs.com/) (v5.x)
- **Database ORM:** [Sequelize](https://sequelize.org/)
- **Database Engine:** [SQLite3](https://sqlite.org/)
- **Authentication:** JSON Web Tokens (`jsonwebtoken`) & `bcryptjs`
- **CORS & Environment:** `cors`, `dotenv`

---

## 📂 Project Directory Structure

```text
WEB-TECH-SMANVAYA/
├── backend/
│   ├── src/
│   │   ├── controllers/      # Route controllers (Auth, Health, Food, Workouts, Goals, etc.)
│   │   ├── middleware/       # JWT Auth and RBAC middleware ('user', 'volunteer', 'admin')
│   │   ├── models/           # Sequelize ORM schema definitions (User, HealthLog, Workout, etc.)
│   │   ├── routes/           # Express modular API router definitions
│   │   └── utils/            # Database initialization and connection helpers
│   ├── .env.example          # Sample environment variables
│   ├── database.sqlite       # Local SQLite database file
│   ├── package.json          # Backend dependencies and scripts
│   ├── seed.js               # Database demo seed script
│   └── server.js             # Express server entry point
│
├── frontend/
│   ├── public/               # Static public assets
│   ├── src/
│   │   ├── components/       # Reusable UI components (Navbar, AICoach, BottomNav, etc.)
│   │   ├── context/          # React Contexts (AuthContext, ThemeContext)
│   │   ├── pages/            # View pages (Dashboard, HealthLog, Nutrition, Workouts, etc.)
│   │   ├── App.jsx           # Main route dispatching and protected route wrapping
│   │   ├── index.css         # TailwindCSS directives and design system tokens
│   │   └── main.jsx          # React DOM entry point
│   ├── index.html            # Single page HTML entry
│   ├── package.json          # Frontend dependencies and Vite scripts
│   └── tailwind.config.js    # Tailwind theme extension & color schemes
│
├── package.json              # Monorepo root runner scripts
└── README.md                 # Project documentation
```

---

## 🚀 Getting Started Locally

### 1. Prerequisites
Ensure you have the following installed on your system:
- **Node.js**: `v18.0.0` or higher ([Download Node.js](https://nodejs.org/))
- **npm**: `v9.0.0` or higher (packaged with Node)
- **Git**: ([Download Git](https://git-scm.com/))

### 2. Clone the Repository
```bash
git clone https://github.com/akha25/WEB-TECH-SMANVAYA.git
cd WEB-TECH-SMANVAYA
```

### 3. Install Dependencies
Install root, backend, and frontend packages:
```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install

# Return to root directory
cd ..
```

### 4. Configure Environment Variables
Inside the `backend/` directory, create a `.env` file (or copy from `.env.example`):

```bash
cd backend
cp .env.example .env
```

Ensure your `backend/.env` contains:
```env
PORT=5000
JWT_SECRET=
NODE_ENV=development
```

Generate a unique signing secret with `node -e "console.log(require('node:crypto').randomBytes(48).toString('base64url'))"` and set `JWT_SECRET`. For hosted sign-in, set the frontend build variable `VITE_API_URL` to the HTTPS backend URL ending in `/api`, and set the backend variable `CLIENT_ORIGINS` to the frontend's exact origin. The hosted demo keeps sign-in disabled until an API URL is configured. Initialize or migrate the production database separately before starting the backend.

For an existing database, back it up and run `node scripts/ensure-health-log-index.js` from `backend` before deploying the daily log changes. The migration stops if duplicates exist and never modifies log records. Reconcile duplicates in staging before applying the index in production.

### 5. Seed the Database (Optional)
Populate initial demo users, goals, and exercise categories:
```bash
# From the backend directory
node seed.js
```

### 6. Run the Application
You can run both backend and frontend concurrently from the root directory:

**Terminal 1 — Backend Server:**
```bash
npm run start:backend
# Server runs on: http://localhost:5000
```

**Terminal 2 — Frontend Client:**
```bash
npm run start:frontend
# Client runs on: http://localhost:5173
```

---

## 📡 Key REST API Endpoints

All endpoints are prefixed with `/api`. Protected routes require the header:  
`Authorization: Bearer <JWT_TOKEN>`

| Method | Endpoint | Access Level | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/auth/register` | Public | Register a new user account |
| `POST` | `/auth/login` | Public | Authenticate user and issue JWT token |
| `GET` | `/auth/me` | Authenticated | Retrieve authenticated user profile |
| `PATCH`| `/auth/profile` | Authenticated | Update user biometrics and daily targets |
| `POST` | `/health/log` | Authenticated | Record daily steps, sleep, water, and calories |
| `GET` | `/health/logs` | Authenticated | Retrieve historical health metric entries |
| `GET` | `/health/stats` | Authenticated | Aggregate vitals summary and averages |
| `POST` | `/food/log` | Authenticated | Log food items with caloric & macro data |
| `GET` | `/food/logs` | Authenticated | Fetch daily nutrition entries |
| `POST` | `/workouts` | Authenticated | Create a custom workout routine |
| `GET` | `/workouts` | Authenticated | List user workouts |
| `POST` | `/posts` | Authenticated | Publish a community wellness post |
| `PATCH`| `/posts/:id/react`| Authenticated | Toggle like/reaction on a post |
| `POST` | `/requests` | Authenticated | Submit a volunteer health support ticket |
| `PATCH`| `/requests/:id/resolve` | Volunteer / Admin | Mark support request as resolved |
| `GET` | `/admin/stats` | Admin only | Platform-wide operational analytics |
| `GET` | `/admin/users` | Admin only | Fetch all registered accounts |
| `PATCH`| `/admin/users/:id/role` | Admin only | Modify user access role |

---

## 🛡️ Security Architecture
- **Password Salting & Hashing:** Sensitive credentials are hashed with `bcryptjs` before persistence.
- **Stateless Tokens:** JWT tokens contain cryptographically signed payloads with expiration timestamps.
- **Route Authorization Middleware:** Prevents privilege escalation by verifying user roles (`user`, `volunteer`, `admin`) prior to controller dispatch.
- **SQL Injection Defense:** Sequelize ORM enforces parameterized queries across all database transactions.

---

## 👨‍💻 Developer & Attribution
- **Developer:** **Akhand Mishra**  
- **Role:** Web Developer Intern (Full-Stack Engineer)  
- **Organization:** [EscapeMob](https://escapemob.com)  
- **Academic Affiliation:** School of Computer Science & Engineering, IILM University, Greater Noida  

---

## 📄 License
This project is open-source and licensed under the [MIT License](LICENSE).
