# JobTrack – Job Application Management System

JobTrack is a full-stack MERN (MongoDB, Express.js, React, Node.js) web application designed to help job seekers and internship applicants organize, track, and manage their job applications in one place.

## Features

- **Dynamic Dashboard:** Live application statistics (`Total`, `Applied`, `Interview`, `Offers`, `Rejected`, `Withdrawn`) aggregated from MongoDB, plus a Recent Applications overview.
- **Applications Management:** Create, view, edit, and delete job applications with confirmation modals and color-coded status badges.
- **Search & Status Filtering:** Search by company name or job title and filter by application status using backend query parameters, sorted newest application date first.
- **Form Validation & UX:** Client-side and server-side validation, loading indicators, success/error notifications, and helpful empty states.
- **Responsive Design:** Clean SaaS-style light theme with collapsible sidebar navigation for desktop, tablet, and mobile.

## Tech Stack

- **Frontend:** React 19, Vite, React Router DOM, Axios, Lucide React, Plain CSS
- **Backend:** Node.js (ES Modules), Express.js, Mongoose, Helmet, CORS, dotenv
- **Database:** MongoDB Atlas

## Project Structure

```text
jobtrack/
├── .gitignore
├── README.md
├── client/
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── src/
│       ├── assets/
│       ├── components/
│       │   ├── ApplicationForm.jsx
│       │   ├── ConfirmModal.jsx
│       │   ├── EmptyState.jsx
│       │   ├── Layout.jsx
│       │   ├── Notification.jsx
│       │   ├── StatCard.jsx
│       │   └── StatusBadge.jsx
│       ├── pages/
│       │   ├── AddApplicationPage.jsx
│       │   ├── ApplicationsPage.jsx
│       │   ├── DashboardPage.jsx
│       │   └── EditApplicationPage.jsx
│       ├── services/
│       │   └── api.js
│       ├── App.jsx
│       ├── index.css
│       └── main.jsx
└── server/
    ├── .env.example
    ├── package.json
    ├── server.js
    ├── config/
    │   └── db.js
    ├── controllers/
    │   ├── applicationController.js
    │   └── healthController.js
    ├── middleware/
    │   └── errorMiddleware.js
    ├── models/
    │   └── Application.js
    └── routes/
        ├── applicationRoutes.js
        └── healthRoutes.js
```

## Prerequisites

- Node.js (v18+ recommended)
- npm
- A MongoDB Atlas cluster connection string

## Installation & Setup

### 1. Install Backend Dependencies
```bash
cd server
npm install
```

### 2. Install Frontend Dependencies
```bash
cd ../client
npm install
```

### 3. Environment Configuration

Create `server/.env` based on `server/.env.example`:
```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Optionally create `client/.env` based on `client/.env.example`:
```env
VITE_API_URL=http://localhost:5000/api
```

## Running the Application

Start both servers in separate terminals:

**Terminal 1 – Backend (`http://localhost:5000`):**
```bash
cd server
npm run dev
```

**Terminal 2 – Frontend (`http://localhost:5173`):**
```bash
cd client
npm run dev
```

To create a production build of the frontend:
```bash
cd client
npm run build
```

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | API and MongoDB connection status |
| `GET` | `/api/applications/stats` | Aggregated application counts by status |
| `GET` | `/api/applications` | List applications (supports `?search=` and `?status=`) |
| `POST` | `/api/applications` | Create a new application |
| `GET` | `/api/applications/:id` | Get a single application by ID |
| `PUT` | `/api/applications/:id` | Update an existing application |
| `DELETE` | `/api/applications/:id` | Delete an application |

## GitHub Submission Instructions

1. Ensure `.env` files are **not** committed (covered by `.gitignore`).
2. Initialize Git and commit your work:
   ```bash
   git init
   git add .
   git commit -m "Initialize JobTrack MERN application"
   ```
3. Add your GitHub remote and push:
   ```bash
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
