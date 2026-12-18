# UI Inventory — Edu.ProvatSoft

This file inventories every page and reusable component found in the frontend and summarizes data sources, UI elements, backend needs, and missing features. It also includes a component reuse matrix and integration priorities.

---

SUMMARY
- Frontend root: `client/src`
- Routing: `client/src/routes/AppRoutes.jsx`
- Shared components: `client/src/components/*`

---

PAGES

Note: Route paths reflect `AppRoutes.jsx` and nested routes.

- Route: `/` (Home)
  - File: [client/src/pages/Home.jsx](client/src/pages/Home.jsx#L1)
  - Purpose: Landing page with hero, universities preview, admission journey, features and CTAs.
  - Layout: `MainLayout` ([client/src/layouts/MainLayout.jsx](client/src/layouts/MainLayout.jsx#L1))
  - Components: `Navbar`, `Footer`, `Universities`, `AdmissionJourney`, `AnnouncementBar`, `Features`, `Succesimages`, `TrustSection`
  - Current data source: Mostly static arrays inside components (e.g., `Universities.jsx` static list)
  - Dummy Data/API: Uses hard-coded lists; no backend call for homepage lists
  - Forms/Tables/Cards/Buttons/Modals: CTA buttons, cards for universities, no modals
  - Authentication required: No
  - Backend APIs needed: `GET /api/universities` for live list, analytics optionally
  - Database tables needed: `universities` (read)
  - Missing features: Dynamic data fetching, pagination, caching
  - Notes: Replace `Universities.jsx` static array with API call

- Route: `/explore-universities` and `/student/explore`
  - File: [client/src/pages/ExploreUniversities.jsx](client/src/pages/ExploreUniversities.jsx#L1)
  - Purpose: Searchable/filterable universities listing
  - Layout: `MainLayout` (public) or `StudentLayout` (nested student route)
  - Components: UI is self-contained; uses `Navbar`/`Footer` via layout
  - Current data source: Inline static `universities` array (4 entries)
  - Dummy Data/API: Static; backend has `GET /api/universities` but page uses no API
  - Forms: Search inputs and select filters
  - Tables/Cards: University cards grid
  - Buttons: View Details (navigates to `/university/:id`)
  - Modals: none
  - Authentication required: No (public) but `StudentLayout` nested variant requires auth
  - Backend APIs needed: `GET /api/universities?search=&location=&course=` with pagination
  - DB tables: `universities`
  - Missing features: API integration, server-side pagination, debounced search

- Route: `/university/:id`
  - File: [client/src/pages/UniversityDetails.jsx](client/src/pages/UniversityDetails.jsx#L1)
  - Purpose: Full university profile, programs, fees, apply CTA, syllabus modal
  - Layout: `MainLayout`
  - Components: `Navbar`, `Footer`, internal hero, syllabus modal UI
  - Current data source: Calls backend `api.get('/universities/:id')` (implemented)
  - Dummy Data/API: Uses backend and falls back to static content when fields missing
  - Forms/Tables/Cards: Programs table, course rows (table), actions (Apply)
  - Buttons/Modals: Syllabus modal (dummy content)
  - Authentication required: No for view; Apply button navigates to student apply (protected route)
  - Backend APIs needed: `GET /api/universities/:id` (exists); syllabus endpoints missing
  - DB tables: `universities`, ideally `courses`, syllabus storage
  - Missing features: course-level syllabus API, editable university admin endpoints

- Route: `/courses` and `/courses/:id`
  - Files: [client/src/pages/ExploreCourses.jsx](client/src/pages/ExploreCourses.jsx#L1), [client/src/pages/KnowMore.jsx](client/src/pages/KnowMore.jsx#L1)
  - Purpose: Course listing and course details
  - Layout: `MainLayout`
  - Components: course cards, details view (KnowMore)
  - Current data source: static `coursesData` in page
  - Backend APIs needed: course GET endpoints
  - DB tables: `courses` (missing)
  - Missing features: API integration and course metadata

- Route: `/apply/:id` (student nested route)
  - File: [client/src/pages/ApplyUniversity.jsx](client/src/pages/ApplyUniversity.jsx#L1)
  - Purpose: Application submission form with file uploads
  - Layout: `StudentLayout`
  - Components: form inputs, file inputs, submit button
  - Current data source: frontend form; expected to POST `FormData` to `/api/applications/apply`
  - Dummy Data/API: Backend `POST /api/applications/apply` exists and supports uploads
  - Forms: SOP, applicant info, file upload fields
  - Authentication required: Yes (protected student route)
  - Backend APIs needed: `POST /api/applications/apply` (exists)
  - DB tables: `applications` (exists but needs refactor), `files` recommended
  - Missing features: frontend wiring verification, progress indicators, file validation UI

- Route: `/student/applications`
  - File: [client/src/pages/StudentApplications.jsx](client/src/pages/StudentApplications.jsx#L1)
  - Purpose: Show student-submitted applications and progress timeline
  - Layout: `StudentLayout`
  - Components: application cards, progress bars
  - Current data source: static `applications` array in the file
  - Dummy Data/API: commented-out `api.get('/student/applications')` exists but not used
  - Forms/Tables: list cards; no edit forms
  - Authentication required: Yes
  - Backend APIs needed: `GET /api/applications/my`, `GET /api/applications/history/:id` (exists)
  - DB tables: `applications`, `application_status_history`
  - Missing features: live data integration, pagination, actions

- Route: `/student/profile`
  - File: [client/src/pages/StudentProfile.jsx](client/src/pages/StudentProfile.jsx#L1)
  - Purpose: Student profile view and edit
  - Layout: `StudentLayout`
  - Components: profile form fields, country selectors
  - Current data source: local form and `localStorage` user; no GET/PUT API used
  - Backend APIs needed: `GET/PUT /api/profiles/:userId` (missing)
  - DB tables: `student_profiles` (exists via registration insert)
  - Missing features: profile fetch/update endpoints, avatar upload

- Route: `/student/home` and `/student/dashboard`
  - Files: [client/src/pages/StudentHome.jsx](client/src/pages/StudentHome.jsx#L1), [client/src/pages/StudentDashboard.jsx](client/src/pages/StudentDashboard.jsx#L1)
  - Purpose: Student landing and dashboard KPIs
  - Layout: `StudentLayout`
  - Components: `KPISection`, cards, quick links
  - Current data source: static arrays and mock KPI data
  - Backend APIs needed: student-specific stats APIs (not present)
  - DB tables: `applications`, `users`

- Route: `/login`, `/register`, `/forgot-password`, `/verify-otp`, `/reset-password`
  - Files: `client/src/pages/Login.jsx`, `StudentRegister.jsx`, `ForgotPassword.jsx`, `VerifyOtp.jsx`, `ResetPassword.jsx`
  - Purpose: auth flows, OTP verification
  - Layout: `MainLayout`
  - Components: auth forms
  - Current data source: `POST /api/auth/*` endpoints exist and are used by frontend forms (likely wired)
  - Backend APIs: `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/send-otp`, `POST /api/auth/verify-otp`, `POST /api/auth/reset-password`
  - DB tables: `users`, `otp_store` (ideal; currently in-memory)

- Route: `/consultation` and `/talk-to-expert`
  - Files: `client/src/pages/Consultation.jsx`, `TalkToExpert.jsx`
  - Purpose: user consultation booking and contact
  - Layout: `MainLayout`/`StudentLayout`
  - Components: service lists (static), call-to-action forms
  - Current data source: static arrays; backend endpoints for leads not present
  - DB tables: `consultations`/`leads` (missing)

- Route: `/contact`, `/about`
  - Files: `client/src/pages/Contact.jsx`, `About.jsx`
  - Purpose: site info and contact details
  - Current data source: static

- Admin routes: `/university-dashboard/*` and `/super-admin-dashboard/*`
  - Files: `client/src/pages/UniversityDashboard.jsx`, `UniversityApplications.jsx`, `pages/UniversityAdmin/*`, `client/src/pages/superadmin/*`
  - Purpose: admin consoles for universities and super-admins
  - Layouts: `UniversityAdminLayout.jsx`, `SuperAdminLayout.jsx`
  - Components: `DashboardLayout` (shared), admin navbars, KPI widgets
  - Current data source: mostly mock/static arrays (e.g., `SuperAdminDashboard.jsx` statsData)
  - Backend APIs needed: `GET /api/applications/all`, `PUT /api/applications/status/:id`, `GET /api/applications/stats/*`, admin user/university management endpoints (missing)
  - DB tables: `applications`, `users`, `universities`, `application_status_history`

---

COMPONENTS (shared)

- `Navbar.jsx` — global navigation; reads `localStorage` for `user` and routes to student areas if logged in.
- `Footer.jsx` — site footer and quick links.
- `AnnouncementBar.jsx` — announcement ticker (static array).
- `AdmissionJourney.jsx` — visual stepper (static).
- `Universities.jsx` — universities card grid (static array duplicate of ExploreUniversities data).
- `ProtectedRoute.jsx` — guards nested routes (checks `localStorage.token` and `localStorage.role`).
- `DashboardLayout.jsx` — shared layout for admin dashboards.
- `KPISection.jsx` — KPI cards used on dashboard pages.
- `Features.jsx`, `Succesimages.jsx`, `Connections.jsx`, `TrustSection.jsx`, `WhatsAppButton.jsx` — presentational components with local static data and styles.

Component Reuse Matrix (rows: components, columns: pages)

| Component | Home | Explore | UniversityDetails | Apply | StudentApps | StudentProfile | Admin Dash | SuperAdmin |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Navbar | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Footer | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Universities | ✓ | ✓ |  |  |  |  |  |  |
| AdmissionJourney | ✓ |  |  |  |  |  |  |  |
| AnnouncementBar | ✓ |  |  |  |  |  |  |  |
| ProtectedRoute |  |  |  | ✓ | ✓ | ✓ | ✓ | ✓ |
| KPISection |  |  |  |  | ✓ | ✓ | ✓ | ✓ |

Shared Components (reused across pages)
- `Navbar`, `Footer`, `ProtectedRoute`, `DashboardLayout`, `KPISection`.

Duplicate / Overlapping Components and Static Data
- `Universities.jsx` component and `ExploreUniversities.jsx` both define static universities lists — duplication of dataset.
- Many components replicate static arrays for features, announcements, gallery items and admin stats; these should be centralized in `data/` or moved behind API endpoints.

Pages Needing Backend Integration (high priority)
- `ExploreUniversities.jsx` — currently static; should call `GET /api/universities`.
- `Universities.jsx` component — replace static array with data from API or `data/universities.js` fixture.
- `StudentApplications.jsx` — replace mock array with `GET /api/applications/my`.
- `StudentProfile.jsx` — add `GET`/`PUT` profile endpoints.
- `ApplyUniversity.jsx` — verify `FormData` submission and progress UI.
- Super-admin and University admin pages — many use mocked `statsData`; integrate with `/api/applications/stats/*` and `/api/applications/all`.
- `ExploreCourses.jsx` and course details — implement `courses` APIs or use `universities.available_courses` mapping.

Component-level Notes / Missing Features
- `ProtectedRoute.jsx` should use a central `AuthContext` rather than reading `localStorage` directly.
- File upload UI needs validation and progress UI in `ApplyUniversity.jsx`.
- Modal content (e.g., syllabus modal in `UniversityDetails.jsx`) uses static/dummy data — create syllabus API or host PDFs.
- Announcement/feature arrays should be in `data/` or provided by the backend.

Integration Priorities (recommended)
1. Wire `ExploreUniversities.jsx` to `GET /api/universities` and remove duplicated static arrays.
2. Integrate `StudentApplications.jsx` with `GET /api/applications/my` and `GET /api/applications/history/:id`.
3. Add `GET/PUT` profile endpoints and wire `StudentProfile.jsx`.
4. Verify `ApplyUniversity.jsx` posts to `POST /api/applications/apply` with files.
5. Wire admin dashboards to stats endpoints (`/api/applications/stats/*`) and `GET /api/applications/all`.

---

If you'd like, I can produce patch suggestions (separate PRs) to incrementally replace static data with API calls and create an `AuthContext`—these will be documentation-only proposals unless you ask me to implement code changes.
