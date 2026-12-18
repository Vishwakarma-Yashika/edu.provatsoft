# Project Overview — Edu.ProvatSoft

This document summarizes the project purpose, architecture, current progress, and technical details for Edu.ProvatSoft.

**Project Purpose**
- Edu.ProvatSoft is an admissions and career-guidance platform that helps students discover universities, explore courses, submit applications, and track application status. The platform includes admin consoles for universities and super-admins to manage applications and view analytics.

**Technology Stack**
- Frontend: React, Vite, React Router, Axios, Recharts
- Backend: Node.js, Express
- Database: MySQL (via `mysql2`)
- Auth: JWT (jsonwebtoken), bcrypt for password hashing
- File uploads: multer (optional)
- Email: nodemailer
- Dev / tooling: dotenv, cors, nodemon, eslint

Dependencies (from package.json)
- Backend (`backend/package.json`): bcrypt, cors, dotenv, express, jsonwebtoken, multer, mysql2, nodemailer, nodemon
- Frontend (`client/package.json`): react, react-dom, react-router-dom, axios, recharts, react-icons, lucide-react, vite, eslint and related dev deps

**Folder Structure (top-level)**
- `client/` — React frontend (Vite)
  - `src/` — source code
    - `pages/` — page components (Home, Login, Student*, University*, superadmin/*)
    - `components/` — shared UI components (Navbar, Footer, ProtectedRoute, Universities, etc.)
    - `layouts/` — `MainLayout`, `StudentLayout`, `UniversityAdminLayout`, `SuperAdminLayout`
    - `routes/` — `AppRoutes.jsx` central routing
    - `api/` — `axios` instance
    - `data/` — sample data fixtures
    - `styles/` — CSS files
- `backend/` — Express API
  - `controllers/` — `authController.js`, `applicationController.js`
  - `routes/` — `authRoutes.js`, `applicationRoutes.js`, `universityRoutes.js`
  - `config/` — `db.js`, `mailConfig.js`
  - `middleware/` — `authMiddleware.js`
  - `uploads/` — uploaded files storage
  - `db-schema.sql` — schema and migrations notes

**Frontend Architecture**
- Routing: Centralized in `client/src/routes/AppRoutes.jsx` using `react-router-dom`. Public routes and nested protected routes for `student`, `university-dashboard`, and `super-admin-dashboard`.
- Layouts: `MainLayout` for public pages, `StudentLayout` for student area, `UniversityAdminLayout` and `SuperAdminLayout` for admin areas.
- Components: Small, focused presentational components (Navbar, Footer, Universities, AdmissionJourney, KPI widgets). Many components use static arrays as fixtures.
- Data fetching: `client/src/api/axios.js` provides an Axios instance pointing at `http://localhost:5000/api`. Most pages currently use local static data; a few call backend endpoints (e.g., `UniversityDetails.jsx`).
- Styling: CSS files per page under `client/src/styles/`, mixed with inline JS styling in some admin layouts (inconsistency).

**Backend Architecture**
- Express app in `backend/server.js` mounting:
  - `/api/auth` → `authRoutes` → `authController` (register, login, send/verify OTP, reset password)
  - `/api/universities` → `universityRoutes` (list + get by id, normalization of `available_courses`)
  - `/api/applications` → `applicationRoutes` → `applicationController` (apply, list, my applications, history, update status, stats)
- Middleware: `authMiddleware.authenticateToken` verifies JWTs; `authorizeRoles` enforces role-based access.
- DB: `mysql2` connection in `backend/config/db.js`. `db-schema.sql` contains migration instructions and sample inserts. `applications` and `universities` tables include fields for files and JSON `available_courses`.
- File uploads: `multer` used (optional dependency). Uploads stored in `backend/uploads`.

**Authentication Flow**
- Registration: `POST /api/auth/register` creates a `users` row and (currently) inserts a `student_profiles` row for profile data.
- Login: `POST /api/auth/login` verifies the password (bcrypt) and returns a JWT containing `id` and a canonical `role`. Backend maps several input role strings into canonical values (`student`, `university_admin`, `super_admin`).
- Token usage: Frontend stores `token`, `user`, and `role` in `localStorage` and uses `ProtectedRoute` to guard client-side routes. Backend endpoints protect resources via `authenticateToken` and `authorizeRoles` middleware.

**User Roles**
- `student` — browse universities, apply, view own applications.
- `university_admin` — review applications for their university, manage courses (UI exists), access university dashboard.
- `super_admin` — global oversight, view analytics, manage universities and users (UI exists, backend support limited).

**Main Features**
- Public browsing: Explore universities and courses with client-side search and filters.
- University details: Detailed profile page with programs and apply CTA.
- Application submission: Multipart form for students with file uploads.
- Application review: Admin endpoints to list and update application status with audit history.
- Authentication and OTP-based password reset (email).
- Analytics endpoints for apps by status and by university.

**Current Progress**
- Backend: Core endpoints implemented (auth, universities list/get, application submit/list/history/update, stats). Role-based middleware and transactional status updates are implemented.
- Frontend: Pages and layouts implemented across public, student and admin areas. Many pages use static/mock data; a subset (e.g., UniversityDetails) uses backend APIs.

**Completed Modules**
- Backend: `auth` (register/login/OTP/reset), `university` read endpoints, `applications` full CRUD-like flow (apply, list, history, update status), stats endpoints.
- Frontend: UI and routing scaffolding for pages, layouts, and components (Navbar, Footer, ProtectedRoute). Student and admin layouts are implemented.

**Incomplete / Missing Modules**
- Frontend wiring: many pages/components still use hard-coded static arrays (ExploreUniversities, StudentApplications, SuperAdmin pages) and need API integration.
- Profile APIs: no dedicated GET/PUT endpoints for `student_profiles` to fetch/update profiles after registration.
- Admin management: endpoints to create/link `university_admin` accounts to specific `universities`, and endpoints to edit `universities` (CRUD) are missing.
- Course management APIs: no dedicated course-level CRUD endpoints; `available_courses` is stored as JSON but no admin API to modify it.
- Verification & approval workflows: missing persistent `verified` flags and endpoints for super-admin verification.
- Notifications: OTP exists in-memory; no persistent notifications table or email triggers for status change.

**External Libraries & Tools**
- Backend: express, mysql2, bcrypt, jsonwebtoken, multer (file uploads), nodemailer (email), cors, dotenv, nodemon.
- Frontend: react, react-router-dom, axios, recharts, react-icons, lucide-react, vite, eslint.

**Assets**
- `backend/uploads/` contains example uploaded files.
- `client/src/assets/` holds static images (logo, etc.).

**Project Strengths**
- Backend includes well-structured controllers and routes with role-based middleware and transactional updates for status changes.
- Database schema supports application history and JSON `available_courses`. The backend normalizes varied DB shapes for the frontend.
- Clear separation of frontend pages, components, and layouts.

**Technical Debt / Risks**
- Frontend uses many static fixtures — risk of divergence from backend model and duplicated data definitions.
- No centralized auth state (frontend uses `localStorage` directly); consider `AuthContext` to manage tokens and refresh flows.
- OTPs stored in-memory (not persistent) — lost on restart and not scalable.
- Lack of admin APIs to manage universities, courses, and verification limits operational workflows.
- Inconsistent styling approach between CSS files and inline JS styles.

**Overall Architecture Summary**
- Edu.ProvatSoft follows a standard SPA + REST API pattern: React (Vite) frontend, Express backend, and MySQL database. Authentication is JWT-based. The backend implements core application workflows (auth, applications, universities) with proper role-based access and audit history. The frontend has comprehensive page and component scaffolding, but requires progressive integration to replace static fixtures with live API calls and to add missing admin and profile endpoints. The codebase is well-organized and ready for incremental completion (services layer, AuthContext, admin CRUD endpoints, notifications).

---

If you'd like, I can now generate a prioritized backlog of missing endpoints and frontend tasks (small incremental PRs), or implement an example integration (documentation only — no code changes unless you ask).
