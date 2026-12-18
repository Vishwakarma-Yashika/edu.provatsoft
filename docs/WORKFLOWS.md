# WORKFLOWS — Edu.ProvatSoft

This document maps business workflows implemented (or partially implemented) in the project. For each workflow I list: Purpose, User Role, Pages involved, Components involved, Backend APIs, Database tables, Data flow, Current implementation, Missing pieces, and Dependencies.

Sources: frontend files in `client/src`, backend files in `backend/` (notably `routes/*`, `controllers/*`, `config/db.js`, and `db-schema.sql`). This is analysis-only; no code changes were made.

---

## 1) Student Registration

- Purpose: Create a student user account and profile to use the platform, apply to universities, and track applications.
- User Role: Student
- Pages involved: `client/src/pages/StudentRegister.jsx`, `client/src/pages/Login.jsx` (follow-up)
- Components involved: `Navbar.jsx` (navigation flow), `ProtectedRoute.jsx` (post-login protection)
- Backend APIs:
  - `POST /api/auth/register` — handled by `backend/controllers/authController.register`.
- Database tables:
  - `users` (stores credentials and role)
  - `student_profiles` (stores profile details)
- Data flow: frontend collects registration + profile fields → POST `/api/auth/register` → backend validates, hashes password, inserts into `users`, then inserts profile into `student_profiles`.
- Current implementation: Backend `register` endpoint exists and inserts both a user row and a `student_profiles` row. Frontend has registration page(s) that likely POST to `/api/auth/register` (verify wiring on `StudentRegister.jsx`).
- Missing implementation / issues:
  - `register` always inserts into `student_profiles`, even when `role` is not `student` (e.g., `university_admin`). This is a logic mismatch and may create invalid student profile rows for non-student roles.
  - Frontend form validation and explicit API wiring for institute/university registration should be verified.
- Dependencies: `backend/config/db.js`, bcrypt for hashing, MySQL database.

---

## 2) Student Login

- Purpose: Authenticate students and issue JWT for protected routes.
- User Role: Student (also supports other roles)
- Pages involved: `client/src/pages/Login.jsx`
- Components involved: `Navbar.jsx` (login button), `ProtectedRoute.jsx` (client-side route protection)
- Backend APIs:
  - `POST /api/auth/login` — `authController.login` verifies credentials, generates JWT including canonicalized `role`.
- Database tables:
  - `users` (email, password, role)
- Data flow: frontend collects credentials → POST `/api/auth/login` → backend verifies password (bcrypt) → returns `{ user, token }` → frontend stores `token`, `user`, `role` in `localStorage`.
- Current implementation: Fully implemented on the backend. Frontend stores token/role in `localStorage` and `Navbar`/`ProtectedRoute` read those keys for navigation and protection.
- Missing implementation / issues:
  - No centralized `AuthContext` or `useAuth` hook; many components read `localStorage` directly (duplication, testability issues).
- Dependencies: `bcrypt`, `jsonwebtoken`, `backend/config/db.js`.

---

## 3) Student Profile

- Purpose: View and edit student profile information used for applications and personalization.
- User Role: Student
- Pages involved: `client/src/pages/StudentProfile.jsx`, `StudentLayout.jsx` (navigation)
- Components involved: profile form UI in `StudentProfile.jsx`, `Footer`, `Navbar`.
- Backend APIs:
  - No explicit profile GET/PUT endpoints found in `backend/routes` or `controllers`. Profile data persistence is handled via `student_profiles` insertion at registration, but there is no dedicated profile read/update API implemented in controllers (not in current controllers).
- Database tables:
  - `student_profiles` (user_id, personal fields)
  - `users` (basic login info)
- Data flow: currently frontend reads `user` from `localStorage`; registration writes a `student_profiles` row on server. There is no explicit API usage detected to fetch or update profile from the backend.
- Current implementation: Frontend has profile UI with static option lists (countries, country codes) and local form elements. Backend stores profile on registration only.
- Missing implementation / issues:
  - Missing `GET /api/profile/:id` and `PUT /api/profile/:id` endpoints for retrieving and updating student profile.
  - Frontend currently relies on `localStorage` for user info instead of fetching profile from the backend.
- Dependencies: `student_profiles` table, `users` table.

---

## 4) Explore Universities (Search & Filter)

- Purpose: Present list of universities, enable search and filters, and navigate to university details.
- User Role: Public / Student
- Pages involved: `client/src/pages/ExploreUniversities.jsx`, `client/src/pages/Home.jsx` (components), `Universities.jsx` component
- Components involved: `Universities.jsx`, `Navbar.jsx`, `Footer.jsx`.
- Backend APIs:
  - `GET /api/universities` — implemented in `backend/routes/universityRoutes.js` with optional query params `search`, `location`, `course`.
- Database tables:
  - `universities` (id, university_name, location, description, rating, fees, available_courses)
- Data flow: frontend may either use inline static arrays (current ExploreUniversities uses a hard-coded list) or call `GET /api/universities?search=...` to fetch results → render list → link to `/university/:id`.
- Current implementation: Frontend `ExploreUniversities.jsx` uses a static inline `universities` array (4 entries) and client-side filtering; `Universities.jsx` component also has a static list. The backend API `GET /api/universities` exists and normalizes rows for `courses` and `fees`.
- Missing implementation / issues:
  - Frontend is not wired to call backend `GET /api/universities`; replace static arrays with API calls for dynamic content.
  - Search parameters and pagination on the frontend are client-side only and limited to the 4 static entries.
- Dependencies: `backend/routes/universityRoutes.js`, `backend/config/db.js`, `client/src/api/axios.js`.

---

## 5) University Details

- Purpose: Show detailed university profile, programs, fees, facilities, and allow student to apply.
- User Role: Public / Student
- Pages involved: `client/src/pages/UniversityDetails.jsx`
- Components involved: `Navbar.jsx`, `Footer.jsx`, modals within the `UniversityDetails.jsx` file.
- Backend APIs:
  - `GET /api/universities/:id` — implemented in `universityRoutes.js` and normalized.
- Database tables:
  - `universities` (with `available_courses` JSON or text)
- Data flow: frontend requests `GET /api/universities/:id` → backend returns normalized row with `courses` and `fees` → frontend displays content; if `courses` missing, UI provides fallback static rows.
- Current implementation: Backend API is implemented and used by `UniversityDetails.jsx` (observed `api.get('/universities/:id')`). Frontend has loading and error states, and a syllabus modal that currently uses static content for the syllabus.
- Missing implementation / issues:
  - Syllabus content is static/dummy; if the backend had detailed syllabi, no endpoint exists to fetch course syllabi currently.
  - University editing endpoints (PUT/POST for university records) are not present — admins cannot update university details via API.
- Dependencies: MySQL `universities` table, `client/src/api/axios.js`.

---

## 6) Apply to University (Application Submission)

- Purpose: Students submit applications to a university with supporting documents.
- User Role: Student
- Pages involved: `client/src/pages/ApplyUniversity.jsx` (form page), `StudentLayout.jsx` navigation
- Components involved: apply form UI (file inputs), `Navbar`, `Footer`
- Backend APIs:
  - `POST /api/applications/apply` — implemented in `backend/routes/applicationRoutes.js` and handled by `applicationController.apply`. Supports multi-part/form-data with optional file uploads for `marksheet`, `idProof`, `photo` via `multer` (optional dependency).
- Database tables:
  - `applications` (student_id, university_id, course_id/course_name, sop, applicant info, file paths, status)
  - `application_status_history` (status change audit trail)
- Data flow: frontend submits form (multipart if files) → `POST /api/applications/apply` → backend validates required fields (student_id, university_id, sop) → stores files to `backend/uploads` when `multer` present → inserts row into `applications` with `status = 'Pending'` → returns `applicationId`.
- Current implementation: Fully implemented on the backend. The route gracefully degrades when `multer` is not installed (routes still mount but `req.files` will be `{}`), and contains robust DB insert and error handling.
- Missing implementation / issues:
  - Frontend `ApplyUniversity.jsx` wiring needs to be verified; ensure it sends `student_id` (from auth token / profile) and files properly in `FormData`.
  - No explicit front-end validation documented; server requires `student_id`, `university_id`, `sop`.
- Dependencies: `multer` (optional), file system write access to `backend/uploads`, `applications` DB table, `backend/config/db.js`.

---

## 7) Student Applications (View & Track)

- Purpose: Students view their submitted applications, statuses, progress, and history.
- User Role: Student
- Pages involved: `client/src/pages/StudentApplications.jsx`
- Components involved: `StudentApplications.jsx` UI (timeline cards)
- Backend APIs:
  - `GET /api/applications/my` — `applicationController.getMyApplications` (requires authentication)
  - `GET /api/applications/history/:id` — `applicationController.getApplicationHistory` (returns status history; enforces ownership for students)
- Database tables:
  - `applications`, `application_status_history`, `universities`
- Data flow: frontend loads `/student/applications` → ideally calls `GET /api/applications/my` with `Authorization: Bearer <token>` to receive student applications and status timestamps → user can then view history via `GET /api/applications/history/:id`.
- Current implementation: Frontend `StudentApplications.jsx` currently initializes with a static `applications` array (mock data). There is a commented-out `api.get('/student/applications')` in the file — incomplete integration. Backend endpoints exist and should be used by the frontend.
- Missing implementation / issues:
  - Frontend needs to switch from static mock data to calling `GET /api/applications/my` and render results.
- Dependencies: Authentication middleware (`authenticateToken`), `applications` table.

---

## 8) University Admin Creation

- Purpose: Create university admin users who can manage applications and courses for a specific university.
- User Role: University Admin (role `university_admin`)
- Pages involved: `client/src/pages/InstituteRegister.jsx` (likely used to register institutes), `client/src/pages/Login.jsx`
- Components involved: registration forms, admin layouts (`UniversityAdminLayout.jsx`) drive the admin experience
- Backend APIs:
  - `POST /api/auth/register` — `authController.register` can create users with a `role` field. There is no dedicated `create-university-admin` endpoint.
  - No endpoint found for assigning university ownership or linking a `user` to a `university` record in `users` table or another mapping table.
- Database tables:
  - `users` (role field)
  - Possibly `universities` (no foreign key mapping to admin in current schema)
- Data flow: frontend would POST registration with `role=university`/`university_admin` → backend inserts `users` row. But linking the created user to a specific `university` is not implemented.
- Current implementation: Basic user creation supports `role` in registration. Admin-specific profile insertion uses the same `student_profiles` insertion (issue noted earlier).
- Missing implementation / issues:
  - No endpoint or DB column mapping admins to a `university` (e.g., `university_admins` table or `universities.admin_id`).
  - `register` inserting `student_profiles` for non-student roles is incorrect and should be split.
- Dependencies: `users` table, `universities` table; frontend `InstituteRegister.jsx`.

---

## 9) University Admin Login

- Purpose: Authenticate university admin users and grant access to `UniversityAdminLayout` routes.
- User Role: `university_admin`
- Pages involved: `client/src/pages/Login.jsx`, `client/src/layouts/UniversityAdminLayout.jsx`
- Components involved: `UniversityAdminLayout.jsx` (sidebar + topbar), `ProtectedRoute.jsx` to enforce `role='university_admin'`.
- Backend APIs:
  - `POST /api/auth/login`
- Database tables:
  - `users`
- Data flow: same as student login; backend `login` normalizes roles (maps several strings to `university_admin`) and returns JWT with canonical role. `ProtectedRoute` checks `localStorage.role` on the frontend.
- Current implementation: Backend supports login with role normalization. Frontend `ProtectedRoute` expects a `role` prop and checks `localStorage` token and role. The admin layout is ready to host admin pages.
- Missing implementation / issues:
  - No centralized auth state (frontend stores token/role in `localStorage` manually).
- Dependencies: `authController.login`, `middleware/authMiddleware` on backend.

---

## 10) University Verification

- Purpose: Verify university records or admin accounts (human approval workflow) before enabling them in production.
- User Role: Super Admin (verifier), University Admin (applicant)
- Pages involved: `client/src/pages/superadmin/*` (UniversitiesManagement, Profile, Settings)
- Components involved: `SuperAdminLayout.jsx`, super-admin pages
- Backend APIs:
  - No explicit verification endpoints discovered (no `POST /api/universities/verify` or `PUT /api/users/:id/verify`).
- Database tables:
  - `users`, `universities` (no `verified` column evident in `db-schema.sql`) — current schema does not include verification flags.
- Data flow: not implemented. Expected flow: admin account creation or university creation → super admin reviews in UI → calls API to set `verified` flag → university/admin becomes active.
- Current implementation: Not implemented; super-admin pages exist on the frontend and show mocked data, but there are no backend endpoints for verifying universities or user accounts.
- Missing implementation / issues:
  - Add `verified` columns and corresponding admin endpoints; connect super-admin UI to those endpoints.
- Dependencies: `superadmin` pages, database migration to add verification fields.

---

## 11) Course Management

- Purpose: Manage courses offered by universities (create/update/delete courses, attach fees and syllabi).
- User Role: University Admin (primary), Super Admin (oversight)
- Pages involved: `client/src/pages/UniversityAdmin/UniversityCourses.jsx` (frontend), `UniversityDetails.jsx` (consumer)
- Components involved: course management UI within `UniversityCourses.jsx`, `UniversityDetails.jsx` lists courses
- Backend APIs:
  - No dedicated course management endpoints discovered. `GET /api/universities` and `GET /api/universities/:id` exist and the `universities` table has an `available_courses` JSON column to store course lists.
- Database tables:
  - `universities.available_courses` JSON column is used to store course lists.
- Data flow: expected: university admin edits courses → POST/PUT `/api/universities/:id/courses` → backend updates `available_courses` JSON → `GET /api/universities/:id` reflects changes.
- Current implementation: Backend supports storing `available_courses` as JSON in the `universities` table (per `db-schema.sql`), but there are no API routes to CREATE/UPDATE `universities` records.
- Missing implementation / issues:
  - Missing admin endpoints for adding/removing courses and uploading syllabi.
  - A separate `courses` table would be preferable for normalized design if course-level metadata is required.
- Dependencies: MySQL JSON support (MySQL 5.7+), `backend/config/db.js`.

---

## 12) Application Review (University Admin / Super Admin)

- Purpose: University admins and super admins review submitted student applications, change statuses (Accept/Reject/Request Info), and record an audit trail.
- User Role: University Admin, Super Admin
- Pages involved: `client/src/pages/UniversityApplications.jsx`, `client/src/pages/superadmin/Applications.jsx`
- Components involved: applications list UI (admin pages), `DashboardLayout` for admin panels
- Backend APIs:
  - `GET /api/applications/all` — `applicationController.getApplications` (authorized for university_admin and super_admin)
  - `PUT /api/applications/status/:id` — `applicationController.updateStatus` (authorized)
  - `GET /api/applications/history/:id` — `applicationController.getApplicationHistory`
- Database tables:
  - `applications`, `application_status_history`, `users`, `universities`
- Data flow: admin loads `/api/applications/all` → reviews application → calls `PUT /api/applications/status/:id` with new `status` → backend updates `applications.status`, inserts row to `application_status_history`, transactionally commits → frontend shows updated status.
- Current implementation: Backend implements all of these endpoints with transaction-safe status updates and history insertion. Frontend admin pages currently use mocked data and should be wired to call backend APIs.
- Missing implementation / issues:
  - Frontend admin pages need integration with these backend endpoints.
- Dependencies: `authenticateToken`, `authorizeRoles` middleware, `applications` tables.

---

## 13) Super Admin Verification (platform-level admin)

- Purpose: Super admin performs high-level verification and oversight (approve universities, manage super-admin features, view global stats).
- User Role: `super_admin`
- Pages involved: `client/src/pages/SuperAdminDashboard.jsx`, `client/src/pages/superadmin/*`
- Components involved: `SuperAdminLayout.jsx`, admin widgets
- Backend APIs:
  - `GET /api/applications/stats/status` — `applicationController.getStatsByStatus` (authorized for super_admin)
  - `GET /api/applications/stats/university` — `applicationController.getStatsByUniversity` (authorized for super_admin)
  - No explicit user verification/approval endpoints found.
- Database tables:
  - `applications`, `universities`, `users`
- Data flow: super admin requests global stats → backend returns aggregated counts and top universities; verification flows are not implemented.
- Current implementation: Stats endpoints exist; super-admin UI pages are present but use static data and need wiring. Verification endpoints are missing.
- Missing implementation / issues:
  - Add verification/approval endpoints and DB flags for users/universities.
- Dependencies: DB aggregations in `applicationController` and `backend/config/db.js`.

---

## 14) Notifications

- Purpose: Notify users (OTP for password reset), alert admins on new applications, and send status-change emails or in-app notifications.
- User Role: All
- Pages involved: OTP UI (`VerifyOtp.jsx`, `ForgotPassword.jsx`), other pages display status but no notification UI was located.
- Components involved: none central; small UI bits for OTP and alerts.
- Backend APIs / services:
  - `POST /api/auth/send-otp` — implemented in `authController.sendOtp` and uses `backend/config/mailConfig.js` (nodemailer) to send emails.
  - No other email, SMS or push notification endpoints found.
- Database tables:
  - No notifications table exists in the schema.
- Data flow: frontend calls `/api/auth/send-otp` with email → backend generates an OTP, stores it temporarily in memory (`otpStore`), sends email via nodemailer.
- Current implementation: OTP email sending is implemented; password reset flow exists (`verify-otp`, `reset-password`). Application-related notifications or emails for status changes are not implemented.
- Missing implementation / issues:
  - No persistence for OTPs (stored in process memory), so OTPs will be lost on server restart; consider a short-lived DB or cache store.
  - No email templates for application status change notifications.
  - No in-app notification store or push infrastructure.
- Dependencies: nodemailer (`backend/config/mailConfig.js` requires `EMAIL_USER` and `EMAIL_PASS` env vars), SMTP credentials.

---

## 15) Dashboard Statistics

- Purpose: Provide aggregated stats to super-admin and possibly to universities (applications by status, top universities by applications).
- User Role: Super Admin (primary), University Admin (possibly)
- Pages involved: `client/src/pages/SuperAdminDashboard.jsx`, `client/src/pages/UniversityDashboard.jsx`, `StudentDashboard.jsx` (student-level KPIs are currently static)
- Components involved: KPI components (`KPISection.jsx`, other dashboard widgets)
- Backend APIs:
  - `GET /api/applications/stats/status` — returns counts per status
  - `GET /api/applications/stats/university` — returns counts per university
  - No other analytics endpoints found.
- Database tables:
  - `applications`, `universities`
- Data flow: frontend requests aggregated endpoints → backend runs SQL GROUP BY queries → returns JSON aggregates.
- Current implementation: Backend provides the two stats endpoints. Frontend dashboards use static mock data and are not wired to these endpoints.
- Missing implementation / issues:
  - Frontend dashboard pages need to consume those endpoints and render live data.
- Dependencies: `applications` table, authorized access (super_admin role required).

---

## 16) Settings

- Purpose: Allow users and admins to manage account and platform preferences.
- User Role: All (role-specific settings pages exist)
- Pages involved: `client/src/pages/superadmin/Settings.jsx`, `client/src/pages/UniversityAdmin/UniversitySettings.jsx`, and others
- Components involved: form UIs inside settings pages
- Backend APIs:
  - No explicit settings APIs discovered (no `PUT /api/users/:id/settings`, etc.)
- Database tables:
  - Possibly `users` or separate settings table (not present)
- Data flow: currently settings pages are front-end placeholders with no matching backend APIs.
- Current implementation: Settings pages exist but are largely UI-only; lacking backend support.
- Missing implementation / issues:
  - Add settings CRUD endpoints and DB storage.
- Dependencies: user auth, database schema updates if persistent settings are required.

---

## 17) Future Workflows Detected (recommended)

- Payments & Fees: Payment gateway integration for deposit/fee payments, invoicing and receipts.
- Scholarship application & management: Scholarship workflows, eligibility checks, and approvals.
- Document verification pipeline: Manual or automated verification of uploaded documents with status flags and reviewer tools.
- Notifications system: persistent notifications (in-app and email) for application events; delivery/retry with a notification table.
- Course-level CRUD: Separate `courses` table and endpoints for normalized course management, syllabi hosting, versioning.
- Role & permission management: Admin interfaces for role assignment, delegated permissions, and audit logs.
- Reports & Exports: CSV/Excel exports for applications, students, and analytics.

---

# Appendix — Key backend endpoints (quick reference)

- Auth
  - `POST /api/auth/register` — register (backend: `authController.register`)
  - `POST /api/auth/login` — login (backend: `authController.login`)
  - `POST /api/auth/send-otp` — send OTP email
  - `POST /api/auth/verify-otp`, `POST /api/auth/reset-password`

- Universities
  - `GET /api/universities` — list, supports query params `search`, `location`, `course` (`universityRoutes.js`)
  - `GET /api/universities/:id` — get single university (normalizes `courses` and `fees`)

- Applications
  - `POST /api/applications/apply` — submit application (supports file uploads)
  - `GET /api/applications/all` — admin-level list (university_admin or super_admin)
  - `GET /api/applications/my` — student-specific list
  - `GET /api/applications/history/:id` — status history
  - `PUT /api/applications/status/:id` — update status (records history)
  - `GET /api/applications/stats/status` — stats by status (super_admin)
  - `GET /api/applications/stats/university` — apps per university (super_admin)

---

If you want, I can now:

- Produce a prioritized backlog of missing API endpoints and DB migrations to complete the workflows.
- Generate a small `services/` plan for the frontend to incrementally replace static data with API calls (one page implemented as example).

End of analysis.
