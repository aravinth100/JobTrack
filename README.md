# JobTrack – Job Application Management System

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT%20%2B%20bcrypt-000000?logo=jsonwebtokens&logoColor=white)

**JobTrack** is a full-stack MERN (MongoDB, Express.js, React, Node.js) web application built to help job seekers and internship applicants organize, track, and manage their job applications in one centralized workspace. Each user has a private account where they can log applications, monitor interview stages, search and filter records, and view real-time pipeline statistics.

---

## Table of Contents

- [Features and Functionality](#features-and-functionality)
- [Technologies Used](#technologies-used)
- [Application Architecture](#application-architecture)
- [Project Folder Structure](#project-folder-structure)
- [Setup and Installation](#setup-and-installation)
- [Environment Variables](#environment-variables)
- [API Endpoints](#api-endpoints)
- [Screenshots and Demonstration](#screenshots-and-demonstration)
- [AI Development Experience – Code0](#ai-development-experience--code0)
- [Testing Status](#testing-status)
- [Future Enhancements](#future-enhancements)
- [Author](#author)

---

## Features and Functionality

- **User Registration and Login:** Secure account creation and sign-in with email and password validation.
- **JWT-Based Authentication:** Stateless JSON Web Token (`Bearer` token) authentication with session persistence via `localStorage` and automatic verification on app load (`/api/auth/me`).
- **Protected Routes:** Client-side route guards (`ProtectedRoute`) and server-side Express authentication middleware (`authenticate`) protecting all application endpoints.
- **Individual User Accounts & Data Isolation:** Every job application is scoped to the authenticated user's `userId`, ensuring users can only view, edit, or delete their own records.
- **Dashboard Statistics:** Live aggregated counts for `Total Applications`, `Applied`, `Interview`, `Offers`, `Rejected`, and `Withdrawn`, plus a Recent Applications table.
- **Full CRUD Operations:** Add, view, edit, and delete job applications with confirmation modals, loading states, and success/error notifications.
- **Search and Status Filtering:** Case-insensitive search by company name or job title and filtering by application status via backend query parameters, sorted newest application date first.
- **Application Status Tracking:** Track progress across `Applied`, `Interview`, `Offer`, `Rejected`, and `Withdrawn` with color-coded status badges.
- **Responsive User Interface:** Clean SaaS-style light theme with a collapsible sidebar for desktop, tablet, and mobile viewports.
- **Persistent MongoDB Atlas Storage:** Cloud-hosted MongoDB database with Mongoose schemas and timestamps.

---

## Technologies Used

- **Frontend:** React.js (v19), Vite, JavaScript (ES Modules), React Router DOM, Axios, Lucide React, Plain CSS
- **Backend:** Node.js, Express.js, Mongoose, JSON Web Tokens (`jsonwebtoken`), Password Hashing (`bcryptjs`), `helmet`, `cors`, `cookie-parser`, `dotenv`
- **Database:** MongoDB Atlas
- **Version Control & Tooling:** Git, GitHub, Code0 AI IDE Agent

---

## Application Architecture

```text
┌────────────────────┐      Axios API Requests       ┌─────────────────────────┐
│   React Frontend   │ ────────────────────────────► │     Express Backend     │
│  (Vite + Router)   │   (Authorization: Bearer JWT) │   (Helmet, CORS, JSON)  │
└────────────────────┘                               └────────────┬────────────┘
                                                                  │
                                                                  ▼
┌────────────────────┐      Mongoose ODM Queries     ┌─────────────────────────┐
│   MongoDB Atlas    │ ◄──────────────────────────── │ Controllers & Middleware│
│  (Users & Apps)    │                               │  (authMiddleware, CRUD) │
└────────────────────┘                               └─────────────────────────┘
```

### Authentication & Data Flow

1. **Registration / Login:** The React frontend sends credentials to `POST /api/auth/register` or `POST /api/auth/login`. The backend hashes passwords with `bcryptjs` (via Mongoose `pre('save')` hook) and returns a signed JWT and user summary.
2. **Session Persistence:** `AuthContext` stores the JWT in `localStorage` and attaches it to every outgoing Axios request via an `Authorization: Bearer <token>` interceptor. On refresh, `GET /api/auth/me` validates the stored token.
3. **Protected Application Data:** All `/api/applications` routes pass through `authenticate` middleware, which verifies the JWT and attaches `req.user`. Controllers filter all queries and mutations by `userId: req.user._id`.

---

## Project Folder Structure

```text
jobtrack/
├── .gitignore
├── README.md
├── screenshots/
├── client/
│   ├── .env.example
│   ├── .gitignore
│   ├── .oxlintrc.json
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── public/
│   │   ├── favicon.svg
│   │   └── icons.svg
│   └── src/
│       ├── App.jsx
│       ├── index.css
│       ├── main.jsx
│       ├── assets/
│       ├── components/
│       │   ├── ApplicationForm.jsx
│       │   ├── ConfirmModal.jsx
│       │   ├── EmptyState.jsx
│       │   ├── Layout.jsx
│       │   ├── Notification.jsx
│       │   ├── ProtectedRoute.jsx
│       │   ├── StatCard.jsx
│       │   └── StatusBadge.jsx
│       ├── context/
│       │   └── AuthContext.jsx
│       ├── pages/
│       │   ├── AddApplicationPage.jsx
│       │   ├── ApplicationsPage.jsx
│       │   ├── DashboardPage.jsx
│       │   ├── EditApplicationPage.jsx
│       │   ├── LoginPage.jsx
│       │   └── RegisterPage.jsx
│       └── services/
│           └── api.js
└── server/
    ├── .env.example
    ├── package.json
    ├── server.js
    ├── config/
    │   └── db.js
    ├── controllers/
    │   ├── applicationController.js
    │   ├── authController.js
    │   └── healthController.js
    ├── middleware/
    │   ├── authMiddleware.js
    │   └── errorMiddleware.js
    ├── models/
    │   ├── Application.js
    │   └── User.js
    └── routes/
        ├── applicationRoutes.js
        ├── authRoutes.js
        └── healthRoutes.js
```

---

## Setup and Installation

### Prerequisites

- Node.js (v18+ recommended)
- npm
- A MongoDB Atlas cluster connection string

### 1. Clone the GitHub Repository

```bash
git clone https://github.com/aravinth100/JobTrack.git
cd JobTrack
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

### 3. Configure MongoDB Atlas

1. Create a free cluster in [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a database user and configure network access (IP allowlist).
3. Copy your connection string for the next step.

### 4. Create the Backend `.env`

Create `server/.env` based on `server/.env.example`:

```bash
cp .env.example .env
```

Update `server/.env` with your MongoDB Atlas URI and JWT secret.

### 5. Install Frontend Dependencies

```bash
cd ../client
npm install
```

### 6. Create the Frontend `.env`

Create `client/.env` based on `client/.env.example`:

```bash
cp .env.example .env
```

### 7. Start the Backend

From the `server/` directory:

```bash
npm run dev
```

The API server runs at `http://localhost:5000`.

### 8. Start the Frontend

From the `client/` directory in a separate terminal:

```bash
npm run dev
```

### 9. Open the Application

Visit `http://localhost:5173` in your browser, register an account, and start tracking applications.

---

## Environment Variables

### Backend (`server/.env`)

| Variable | Description | Example Placeholder |
| :--- | :--- | :--- |
| `PORT` | Port for the Express server | `5000` |
| `MONGO_URI` | MongoDB Atlas connection string | `mongodb+srv://<username>:<password>@<cluster-url>/jobtrack?retryWrites=true&w=majority` |
| `CLIENT_URL` | Allowed CORS origin for frontend | `http://localhost:5173` |
| `JWT_SECRET` | Secret key used to sign JWT tokens | `your_jwt_secret_here` |
| `JWT_EXPIRES_IN` | JWT expiration duration | `7d` |

### Frontend (`client/.env`)

| Variable | Description | Example Placeholder |
| :--- | :--- | :--- |
| `VITE_API_URL` | Base URL for backend API requests | `http://localhost:5000/api` |

---

## API Endpoints

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Public | Server and MongoDB connection status |
| `POST` | `/api/auth/register` | Public | Register a new user account |
| `POST` | `/api/auth/login` | Public | Authenticate user and issue JWT |
| `GET` | `/api/auth/me` | Protected | Get current authenticated user |
| `POST` | `/api/auth/logout` | Public | Logout confirmation |
| `GET` | `/api/applications/stats` | Protected | User-specific application counts by status |
| `GET` | `/api/applications` | Protected | List user applications (`?search=` & `?status=`) |
| `POST` | `/api/applications` | Protected | Create a new job application |
| `GET` | `/api/applications/:id` | Protected | Get a single application by ID |
| `PUT` | `/api/applications/:id` | Protected | Update an existing application |
| `DELETE` | `/api/applications/:id` | Protected | Delete an application |

---

## Screenshots and Demonstration

The `screenshots/` directory is reserved for application screenshots:

- `screenshots/login.png` – Login page
- `screenshots/register.png` – Registration page
- `screenshots/dashboard.png` – Dashboard with live statistics and recent applications
- `screenshots/applications.png` – Applications list with search and status filters
- `screenshots/add-application.png` – Add application form
- `screenshots/edit-application.png` – Edit application form

> **Note:** Automated browser screenshots were not captured during preparation because Chrome remote debugging (`DevToolsActivePort`) was unavailable in the local automation environment. To add them manually, run both `server` and `client`, open `http://localhost:5173`, capture each screen, and save the PNG files into `screenshots/`.

---

## AI Development Experience – Code0

During the development of JobTrack, **Code0 AI IDE Agent** was used as an AI development assistant while I reviewed the generated code, configured the environment, and guided each stage of implementation and testing:

1. **Backend Development:** Assisted in scaffolding Express API routes, controllers, Mongoose models, centralized error-handling middleware, and full CRUD operations.
2. **Database Integration:** Helped configure the MongoDB Atlas connection (`db.js`), enforce connection before server startup, and design Mongoose schemas with validation and timestamps.
3. **Frontend Development:** Assisted in building modular React components, the responsive sidebar layout, dashboard stat cards, reusable Add/Edit forms, and search/status filtering connected to Axios.
4. **Authentication:** Supported implementing user registration, login, `bcryptjs` password hashing, JWT generation and verification middleware, React `ProtectedRoute` guards, `AuthContext` persistence, and user-scoped data queries.
5. **Debugging and Testing:** Helped identify and resolve integration issues, run `vite build`, `oxlint`, and `node --check` validations, and execute live API verification scripts against MongoDB Atlas.

---

## Testing Status

| Check | Status | Notes |
| :--- | :--- | :--- |
| Backend syntax check (`node --check server/server.js` + auth modules) | Passed | Exit code `0` across checked backend files |
| Frontend production build (`npm run build`) | Passed | Built `2293` modules in `880ms` with `0` errors |
| Frontend lint (`npm run lint`) | Passed (warnings only) | `0` errors, `8` React compiler/fast-refresh warnings |
| Live MongoDB Atlas & Auth API tests | Passed | Verified `/api/health`, `/api/auth/*`, unauthenticated `401`, and protected `/api/applications*` CRUD & stats |
| Automated Browser E2E / Screenshots | Pending | Blocked because Chrome DevTools remote debugging (`DevToolsActivePort`) was not active |

---

## Future Enhancements

- Cloud deployment (e.g., Render / Railway for backend and Vercel / Netlify for frontend)
- Email interview reminders and follow-up notifications
- Calendar integration for interview scheduling
- Resume and cover letter document management
- Extended application analytics and conversion charts
- Password reset and email verification functionality

---

## Author

- **Name:** Aravinth P.
- **Education:** MCA Student
- **GitHub:** [https://github.com/aravinth100](https://github.com/aravinth100)
- **Portfolio:** [https://aravinthport.netlify.app](https://aravinthport.netlify.app)
