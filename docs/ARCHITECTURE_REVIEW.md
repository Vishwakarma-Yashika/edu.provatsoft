(This file is an architectural review derived from the existing project documentation in `docs/` and code observations. It lists identified issues, their severity, affected files/areas, and concise recommendations.)

# Architecture Review — Edu.ProvatSoft

Summary:
- Source: `docs/FRONTEND.md`, `docs/PROJECT_OVERVIEW.md`, `docs/DATABASE.md`, `docs/UI_INVENTORY.md`, `docs/API_MAPPING.md`, `docs/WORKFLOWS.md`.
- Scope: frontend + backend architecture, DB design, API surface, security, performance, and repository structure.

---

1) Missing features
- Persistent OTP store (Critical)
	- Why: Current `otpStore` is in-memory; OTPs lost on restart, not scalable.
	- Affected: `backend/controllers/authController.js`, `backend/config/mailConfig.js`.
	- Recommendation: Add `otp_store` table or use Redis with TTL; persist OTPs and expiration.

- Profile GET/PUT APIs (High)
	- Why: Frontend relies on `localStorage` for profile data; no endpoints to fetch/update profiles.
	- Affected: `client/src/pages/StudentProfile.jsx`, `backend/*` (no `userController` present).
	- Recommendation: Implement `GET /api/users/me` and `PUT /api/users/me` and use them in frontend.

- File metadata table and file endpoints (High)
	- Why: File paths are stored inline in `applications` limiting auditability and reuse.
	- Affected: `backend/controllers/applicationController.js`, `backend/uploads`, frontend `ApplyUniversity.jsx`.
	- Recommendation: Add `files` table and `POST/GET/DELETE /api/files` endpoints; migrate paths to metadata.

- Course-level CRUD and normalized `courses` table (High)
	- Why: Courses are stored as JSON in `universities.available_courses` — not ideal for search and management.
	- Affected: `backend/routes/universityRoutes.js`, `client/src/pages/UniversityAdmin/UniversityCourses.jsx`.
	- Recommendation: Add `courses` table and course management endpoints.

- Admin verification endpoints & `is_verified` flags (Medium)
	- Why: Super-admin verification flows and flags are missing.
	- Affected: `client/src/pages/superadmin/*`, `backend` (no verify endpoints).
	- Recommendation: Add verification columns and admin endpoints for approving universities/users.

---

2) Duplicate functionality
- Duplicate static datasets (Medium)
	- Instances: `client/src/components/Universities.jsx` vs `client/src/pages/ExploreUniversities.jsx` both define static `universities` arrays; many components duplicate `features`, `announcements`, `stats` arrays.
	- Files: `client/src/components/Universities.jsx`, `client/src/data/universities.js`, `client/src/pages/*` (multiple)
	- Recommendation: Centralize fixtures in `client/src/data/` or replace with API-driven services (`client/src/services/*`).

---

3) Inconsistent naming and patterns
- Role naming free-text vs canonical roles (High)
	- Why: Roles are normalized in code (strings) instead of DB; this fosters inconsistency and accidental role gaps.
	- Files: `backend/controllers/authController.js`, `backend/middleware/authMiddleware.js`, `client/src/components/ProtectedRoute.jsx`.
	- Recommendation: Add `roles` table and use `role_id` FKs; standardize role strings and use a central `AuthContext` client-side.

- Styling inconsistency (Low)
	- Why: Mix of CSS files per page and inline JS styles in admin layouts; causes maintenance overhead.
	- Files: `client/src/styles/*`, `client/src/layouts/SuperAdminLayout.jsx` (inline styles)
	- Recommendation: Pick one approach (CSS Modules, Tailwind, or CSS-in-JS) and standardize.

---

4) Dead code / Unused code
- Empty or placeholder docs (Low)
	- Files: `docs/CHANGELOG.md` is empty; harmless but tidy-up recommended.
- Unused `context/` directory (Low)
	- Files: `client/src/context/` exists but contains no providers; indicates planned but unimplemented `AuthContext`.
	- Recommendation: Remove or implement; add `useAuth` and `AuthContext` as next step.

---

5) Unused pages and components
- Pages/components using only mocked data (Medium)
	- Examples: `client/src/pages/ExploreUniversities.jsx`, `client/src/pages/StudentApplications.jsx`, many `client/src/pages/superadmin/*` pages use static arrays.
	- Impact: UI may diverge from backend model; hidden bugs when switching to live APIs.
	- Recommendation: Prioritize wiring these pages to existing APIs (`GET /api/universities`, `GET /api/applications/my`, stats endpoints).

---

6) Missing APIs
- Profile endpoints (Critical) — `GET/PUT /api/users/me` (see Missing features)
- Files endpoints (High) — `POST/GET/DELETE /api/files`
- Courses endpoints (High) — `GET/POST/PUT/DELETE /api/courses` or nested under `/api/universities/:id/courses`
- Admin management endpoints (High) — `POST/PUT /api/universities`, mapping `university_admins` and user management APIs
- Leads/consultations (Medium) — `POST /api/leads` or `POST /api/consultations`

---

7) Missing database tables (from `docs/DATABASE.md`) — ranked
- `roles` (High)
- `files` (High)
- `courses` (High)
- `university_admins` mapping (High)
- `otp_store` persistent OTPs (Critical)
- `notifications` (Medium)
- `audit_logs` (Medium)
- `consultations/leads` (Low)

---

8) Missing validations
- Server-side validation coverage (High)
	- Why: Several endpoints accept user input without explicit validation; e.g., `register`, `apply` and status updates require strong validation to avoid bad data.
	- Files: `backend/controllers/*` (authController, applicationController, universityRoutes)
	- Recommendation: Add `Joi` or `express-validator` schemas and centralize validation middleware.

- Client-side validation (Medium)
	- Why: Forms (apply, register, profile) lack consistent client-side validation and file checks.
	- Files: `client/src/pages/ApplyUniversity.jsx`, `StudentRegister.jsx`, `StudentProfile.jsx`
	- Recommendation: Add form validation and UX feedback (errors, size/type pre-checks, progress bars for uploads).

---

9) Missing authentication checks
- Apply route protection (High)
	- Observation: `POST /api/applications/apply` currently allows submission; docs note the frontend must include `student_id` or rely on token-derived user. Apply should require `authenticateToken`.
	- Files: `backend/routes/applicationRoutes.js`, `client/src/pages/ApplyUniversity.jsx`
	- Recommendation: Protect apply route, derive `student_id` from JWT server-side rather than trusting frontend field.

---

10) Missing authorization checks
- University-admin scoping (Critical)
	- Why: Admin endpoints must enforce scoping so a `university_admin` can only view/update applications for their university. `authorizeRoles` exists but finer-grained ownership checks are needed.
	- Files: `backend/middleware/authMiddleware.js`, `backend/controllers/applicationController.js`
	- Recommendation: Add `authorizeOwnership` middleware that verifies `university_id` association for `university_admin` role.

---

11) Security concerns
- In-memory OTPs (Critical) — OTPs lost on restart; potential for brute-force and no rate limiting.
	- Recommendation: Persist OTPs with TTL in DB/Redis and add rate limiting per IP/email.

- Token storage & refresh (High)
	- Observation: Frontend stores JWT in `localStorage` (vulnerable to XSS); no refresh token flow observed.
	- Recommendation: Consider storing refresh tokens in secure httpOnly cookies and use short-lived access tokens; implement token refresh endpoint and revocation list (`refresh_tokens` table).

- Input sanitization & SQL injection (High)
	- Recommendation: Use parameterized queries (mysql2 supports prepared statements), validate and sanitize inputs, and run security linting.

- File upload validation (High)
	- Recommendation: Enforce file type/size checks, store outside webroot or behind signed URLs, and scan for malware if possible.

---

12) Performance concerns
- Static data duplication and client-side filtering (Medium)
	- Why: Pages using static arrays and client-side filtering won't scale; server-side pagination and search required.
	- Affected: `ExploreUniversities.jsx`, `Universities.jsx`.
	- Recommendation: Implement server-side pagination, indexing, and client-side lazy-loading.

- Heavy reads not cached (Medium)
	- Why: Aggregation endpoints (stats) and list endpoints may be expensive under load.
	- Recommendation: Add caching (Redis) for read-heavy endpoints and CDN for static assets.

---

13) Suggested folder restructuring
- Create `client/src/services/` (Medium)
	- Purpose: centralize API calls (UniversitiesService, ApplicationsService, AuthService) and remove duplicated static fixtures.
- Create `client/src/context/` providers (AuthContext) and `client/src/hooks/` for `useAuth`, `useFetch` (Medium)
- Normalize backend `controllers/` grouping: separate `filesController.js`, `userController.js`, `adminController.js` (Low)
- Add `backend/db-migrations/` and `backend/db-seeds/` directories (Medium) to track schema evolution (see `docs/DATABASE.md`).

---

14) Ranking summary (quick view)
- Critical: persistent `otp_store`, `authorizeOwnership` for admin scoping, protecting apply route, OTP rate limiting and token storage strategy
- High: profiles APIs, files table & endpoints, courses normalization, role canonicalization, server-side validation, file upload checks
- Medium: admin verification endpoints, notifications table, caching, tests, standardized styling, services/context on frontend
- Low: empty changelog cleanup, i18n scaffolding, accessibility polish, folder renames

---

Concluding recommendations (short)
- Immediate (sprint 1): Implement persistent OTP store + rate limiter, add profile GET/PUT, protect apply route (derive student from JWT), centralize roles in DB, and create `files` metadata table.
- Short-term (sprint 2): Add `courses` table and course APIs, wire frontend pages that use static data to live APIs (`ExploreUniversities`, `StudentApplications`, super-admin pages), add server-side validation, and implement `AuthContext` on frontend.
- Medium-term (sprint 3+): Add caching, file storage migration, notifications, admin verification flows, testing, CI, and infra (migrations, backups).

If you want, I can produce a prioritized backlog of PR-sized tasks to address the Critical/High items (analysis-only).

