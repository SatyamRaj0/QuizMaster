# ⚡ QuizMaster — Online Quiz Platform

A full-stack quiz platform built with **React + Vite** (frontend) and **Spring Boot** (backend).

## 🚀 Quick Start

### Prerequisites
- **Java 17+** — [Download](https://adoptium.net/)
- **Maven 3.8+** — [Download](https://maven.apache.org/) (or use the included wrapper)
- **Node.js 18+** — [Download](https://nodejs.org/)

---

### 1. Start the Backend

```bash
cd backend
mvn spring-boot:run
```

The API will start at **http://localhost:8080**

> The H2 in-memory database is used — **no database setup required!**
> Sample data (5 quizzes, 2 users) is seeded automatically on startup.

---

### 2. Start the Frontend

```bash
cd frontend
npm install
npm run dev
```

The app will open at **http://localhost:5173**

---

## 🔑 Demo Credentials

| Username | Password  | Role  |
|----------|-----------|-------|
| `demo`   | `demo123` | User  |
| `admin`  | `admin123`| Admin |

---

## ✨ Features

- **5 pre-loaded quizzes** across Science, Tech, History, Math & General
- **JWT Authentication** — register, login, secure sessions
- **Timed Quiz Engine** — countdown timer with auto-submit
- **Scoring System** — points, speed bonuses, pass/fail tracking
- **Detailed Results** — per-question feedback with explanations
- **Global Leaderboard** — ranked by total points
- **User Dashboard** — stats, streak, recent attempts
- **Create Quizzes** — multiple choice & true/false question builder
- **Search & Filter** — by category, difficulty, keyword

## 🗂 Project Structure

```
quizmaster/
├── backend/                  # Spring Boot
│   ├── src/main/java/com/quizmaster/
│   │   ├── config/           # Security, CORS, DataSeeder
│   │   ├── controller/       # REST endpoints
│   │   ├── dto/              # Request/response objects
│   │   ├── model/            # JPA entities
│   │   ├── repository/       # Spring Data repos
│   │   ├── security/         # JWT filter + util
│   │   └── service/          # Business logic
│   └── src/main/resources/
│       └── application.properties
└── frontend/                 # React + Vite
    └── src/
        ├── api/              # Axios client
        ├── components/       # Layout, Navbar
        ├── pages/            # All page components
        └── store/            # Zustand auth store
```

## 🛠 Tech Stack

| Layer     | Technology                              |
|-----------|-----------------------------------------|
| Frontend  | React 18, Vite, React Router, Zustand   |
| Styling   | Pure CSS (cyberpunk design system)      |
| Animation | Framer Motion, CSS animations           |
| Backend   | Spring Boot 3.2, Spring Security        |
| Database  | H2 In-Memory (auto-configured)          |
| Auth      | JWT (jjwt 0.12.3)                       |
| Build     | Maven                                   |

## 🔧 API Endpoints

```
POST /api/auth/register       Register new user
POST /api/auth/login          Login

GET  /api/quizzes             List all quizzes (+ ?category= ?search=)
GET  /api/quizzes/:id         Get quiz with questions
POST /api/quizzes             Create quiz (auth required)

POST /api/attempts            Submit quiz attempt (auth required)
GET  /api/attempts/my         My attempt history (auth required)

GET  /api/users/me            My stats & recent attempts (auth required)
GET  /api/leaderboard         Global leaderboard
```

## 🗄 H2 Console

While backend is running, visit: **http://localhost:8080/h2-console**
- JDBC URL: `jdbc:h2:mem:quizmaster`
- Username: `sa` | Password: *(empty)*
