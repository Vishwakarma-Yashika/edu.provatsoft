# Development Roadmap

This document provides a prioritized development roadmap for the project, organized into High, Medium, and Low priority tasks. Each task includes: Description, Why it is needed, Dependencies, Files affected, Backend APIs required, Database tables required, Estimated complexity, and Estimated development order.

---

## High Priority

1) Authentication & Authorization (robust)
 - Description: Harden and complete authentication and authorization flows: persistent OTP store, role-aware registration/login, password policies, refresh tokens, token revocation, role-based middleware enforcement.
 - Why it is needed: Core security provider for all protected endpoints and role-specific UI; current in-memory OTPs and some role inconsistencies are brittle for production.
 - Dependencies: Database migrations (OTP table, refresh_tokens table), email service configuration, `jsonwebtoken`, `bcrypt`, rate-limiter middleware.
 - Files affected: backend/controllers/authController.js, backend/routes/authRoutes.js, backend/middleware/authMiddleware.js, backend/config/mailConfig.js, client/src/api/axios.js, client/src/components/ProtectedRoute.jsx, client/src/context/AuthContext (new), client/src/pages/Login.jsx, client/src/pages/Register.jsx, client/src/pages/ForgotPassword.jsx, client/src/pages/ResetPassword.jsx
 - Backend APIs required: `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/token/refresh`, `POST /api/auth/logout`, `POST /api/auth/send-otp`, `POST /api/auth/verify-otp`, `POST /api/auth/reset-password` (idempotent, rate-limited)
 - Database tables required: `users`, `roles`, `otp_store`, `refresh_tokens`, `profiles` (per-role profile data)
 - Estimated complexity: High
 - Estimated development order: 1

2) Profiles API & Frontend Integration
 - Description: Implement persistent user profile CRUD and role-specific profile endpoints, and wire frontend pages to use backend profiles instead of static placeholders.
 - Why it is needed: Many pages show static or mocked profile data; real workflows need profile retrieval and updates.
 - Dependencies: Authentication & Authorization, DB `profiles` table, migration to normalize existing profile-like fields.
 - Files affected: backend/controllers/userController.js (new), backend/routes/userRoutes.js (new), client/src/pages/StudentProfile.jsx, client/src/pages/UniversityDetails.jsx, client/src/pages/StudentRegister.jsx, client/src/pages/InstituteRegister.jsx, client/src/api/axios.js
 - Backend APIs required: `GET /api/users/me`, `PUT /api/users/me`, `GET /api/users/:id` (admin), `PUT /api/users/:id` (admin)
 - Database tables required: `profiles`, `users` (FK), `roles`
 - Estimated complexity: Medium
 - Estimated development order: 2

3) File Uploads & Metadata Table
 - Description: Add robust file handling with a `files` metadata table (filename, path/URL, mime, size, uploader_id, uploaded_at), secure storage (local S3-compatible or cloud), and streaming download endpoints.
 - Why it is needed: Current `applications` store file paths inline; this limits reuse, auditing, and searching. Centralized metadata eases cleanup, secure access, and integrity checks.
 - Dependencies: Multer or streaming upload middleware, storage provider credentials, migrations to create `files` table, access-control middleware.
 - Files affected: backend/controllers/applicationController.js, backend/controllers/filesController.js (new), backend/routes/applicationRoutes.js, backend/routes/fileRoutes.js (new), client/src/pages/ApplyUniversity.jsx, uploads/ or cloud storage config, backend/config/
 - Backend APIs required: `POST /api/files` (upload), `GET /api/files/:id` (download/stream), `DELETE /api/files/:id`, `GET /api/files?owner=:id` (list)
 - Database tables required: `files`, `users`
 - Estimated complexity: Medium
 - Estimated development order: 3

4) Applications Flow + Status History
 - Description: Complete and harden application submission, status transitions with atomic transactions, and an application history table to audit changes and comments.
 - Why it is needed: Core business flow; must preserve history and ensure consistent state transitions (e.g., accept → enrolled) and notifications.
 - Dependencies: Authentication, `files` metadata, `applications` table migration (history table), transactional DB support.
 - Files affected: backend/controllers/applicationController.js, backend/routes/applicationRoutes.js, client/src/pages/StudentApplications.jsx, client/src/pages/UniversityApplications.jsx, client/src/components/ApplicationList.jsx
 - Backend APIs required: `POST /api/applications/apply`, `GET /api/applications/my`, `GET /api/applications/:id`, `GET /api/applications/all` (admin/university), `PUT /api/applications/status/:id`, `GET /api/applications/:id/history`
 - Database tables required: `applications`, `application_history`, `files`, `users`, `universities`
 - Estimated complexity: High
 - Estimated development order: 4

5) Universities & Courses CRUD + Normalization
 - Description: Build full create/read/update/delete endpoints for `universities` and `courses` with normalized relations (separate `courses` table, `university_courses` join or `courses` with university_id). Ensure fees and structured course data are stored properly (avoid ad-hoc JSON where possible).
 - Why it is needed: Current data is partially stored as JSON and duplicated on frontend; normalized APIs are required for search, filters, and admin management.
 - Dependencies: DB migrations for `courses`, `university_courses` (or `courses.university_id`), admin auth, file metadata for university assets.
 - Files affected: backend/controllers/universityController.js (enhanced), backend/routes/universityRoutes.js, backend/controllers/courseController.js (new), client/src/pages/ExploreUniversities.jsx, client/src/pages/UniversityDetails.jsx, client/src/components/Universities.jsx, client/src/pages/ApplyUniversity.jsx
 - Backend APIs required: `GET /api/universities`, `GET /api/universities/:id`, `POST /api/universities`, `PUT /api/universities/:id`, `DELETE /api/universities/:id`, `GET /api/courses`, `GET /api/universities/:id/courses`, `POST /api/courses`, `PUT /api/courses/:id`, `DELETE /api/courses/:id`
 - Database tables required: `universities`, `courses`, `university_admins` (mapping), `files`
 - Estimated complexity: High
 - Estimated development order: 5

6) Frontend Auth Integration & Replace Mocks
 - Description: Add `AuthContext`, use real API calls across pages, replace static mock datasets with live data, and ensure error & loading states are handled.
 - Why it is needed: Many frontend pages use static/dummy data; wiring to backend will enable real user workflows and testing.
 - Dependencies: Authentication APIs, Profiles APIs, Universities/Courses APIs, client-side state management (Context or lightweight store).
 - Files affected: client/src/context/AuthContext.jsx (new), client/src/components/ProtectedRoute.jsx, client/src/pages/* (multiple: ExploreUniversities.jsx, StudentApplications.jsx, UniversityDetails.jsx), client/src/api/axios.js
 - Backend APIs required: Profile, Auth, Universities, Applications endpoints listed above
 - Database tables required: `users`, `profiles`, `universities`, `courses`, `applications`
 - Estimated complexity: Medium
 - Estimated development order: 6

7) Validation & Security Hardening
 - Description: Add server-side and client-side validation, sanitize inputs, enforce password complexity, add rate limiting, CORS hardening, helmet, and request size limits.
 - Why it is needed: Prevent common vulnerabilities, protect APIs from abuse, and ensure data integrity.
 - Dependencies: Auth system, validation library (Joi or express-validator), rate-limiter (express-rate-limit), helmet.
 - Files affected: backend/controllers/* (add validation), backend/middleware/authMiddleware.js, backend/server.js, client/src/pages/* (form validation improvements)
 - Backend APIs required: applies to all endpoints
 - Database tables required: none additional (applies to existing tables)
 - Estimated complexity: Medium
 - Estimated development order: 7

8) Email & Notification System
 - Description: Move mail sending to a queue or transactional process, ensure OTP and transactional emails persist, and add in-app notifications or push notification scaffolding.
 - Why it is needed: Reliable delivery and retry, decouple requests from email latency, and support future notification channels.
 - Dependencies: Mail provider creds, a job queue (Bull/Redis or worker), transactional hooks on status changes.
 - Files affected: backend/config/mailConfig.js, backend/controllers/authController.js (OTP), backend/controllers/notificationController.js (new), applicationController.js (status hooks)
 - Backend APIs required: `GET /api/notifications`, `POST /api/notifications/mark-read`, plus integration hooks for email sending
 - Database tables required: `notifications`, `otp_store` (if not already), `jobs` (if persisted)
 - Estimated complexity: Medium
 - Estimated development order: 8

9) Tests: Unit and Integration for Core Flows
 - Description: Add automated tests for authentication, applications submission, and universities endpoints (unit + integration), and run them in CI.
 - Why it is needed: Reduce regressions and validate behavior across releases.
 - Dependencies: Test runner (Jest/Mocha), test DB or in-memory DB (sqlite/mysql container), mocking libs.
 - Files affected: tests/backend/auth.test.js (new), tests/backend/applications.test.js (new), .github/workflows/ci.yml (new)
 - Backend APIs required: test targets all core endpoints
 - Database tables required: same as runtime; use migrations/seeding for test environment
 - Estimated complexity: Medium
 - Estimated development order: 9

10) Database Migrations & Backup Strategy
 - Description: Implement robust migration scripts, version control for schema, and scheduled backups (dumps or managed provider snapshots).
 - Why it is needed: Manage schema evolution and ensure recoverability in production.
 - Dependencies: Migration tool (knex, sequelize, or flyway), backup utility, backup target storage.
 - Files affected: backend/db-migrations/ (new), backend/db-schema.sql, deployment scripts
 - Backend APIs required: none
 - Database tables required: n/a (migration management)
 - Estimated complexity: Medium
 - Estimated development order: 10

---

## Medium Priority

11) Admin Dashboards & Role Mappings
 - Description: Build admin UIs and APIs to manage universities, courses, users, and applications; add `university_admins` and `roles` mapping.
 - Why it is needed: Administrative control over core entities and user management.
 - Dependencies: Auth/roles, Universities/Courses CRUD, Frontend role-based views.
 - Files affected: client/src/layouts/SuperAdminLayout.jsx, client/src/layouts/UniversityAdminLayout.jsx, backend/controllers/adminController.js (new), backend/routes/adminRoutes.js (new)
 - Backend APIs required: admin CRUD endpoints: `/api/admin/*`, user-role management endpoints
 - Database tables required: `roles`, `university_admins`, `audit_logs`
 - Estimated complexity: Medium
 - Estimated development order: 11

12) Search, Filters & Pagination
 - Description: Add full-text search, filters, and pagination support for listing universities and courses; provide backend query params and frontend controls.
 - Why it is needed: Scalability and improved user experience on large datasets.
 - Dependencies: Database indexes, query design, frontend pagination components.
 - Files affected: backend/routes/universityRoutes.js, backend/controllers/universityController.js, client/src/pages/ExploreUniversities.jsx, client/src/components/Universities.jsx
 - Backend APIs required: `GET /api/universities?query=&page=&limit=&filters=...`
 - Database tables required: existing `universities` and `courses` with indexes
 - Estimated complexity: Medium
 - Estimated development order: 12

13) Caching & Performance (query caching, CDN for assets)
 - Description: Add server-side caching for heavy reads (Redis), CDN for static assets, and database query optimizations.
 - Why it is needed: Improve latency and support scaling.
 - Dependencies: Redis or cache provider, infra/hosting changes (CDN), cache invalidation strategy.
 - Files affected: backend/controllers/* (cache wrappers), deployment infra
 - Backend APIs required: none new
 - Database tables required: none new
 - Estimated complexity: Medium
 - Estimated development order: 13

14) API Contracts & OpenAPI Spec
 - Description: Draft OpenAPI (Swagger) specifications for public/internal APIs; generate client SDK stubs if useful.
 - Why it is needed: Strong contract between frontend and backend, easier testing and onboarding.
 - Dependencies: Stable endpoints, codegen tooling
 - Files affected: docs/openapi.yaml (new), client/src/api/ (SDK generated)
 - Backend APIs required: all core endpoints to be specified
 - Database tables required: none
 - Estimated complexity: Low
 - Estimated development order: 14

15) Logging, Monitoring & Error Reporting
 - Description: Add structured logging, centralized logs, and error reporting (Sentry or similar); expose health and metrics endpoints.
 - Why it is needed: Observability for production incidents and performance monitoring.
 - Dependencies: Logging service, credentials, monitoring tooling
 - Files affected: backend/server.js, backend/middleware/loggingMiddleware.js (new), deployment
 - Backend APIs required: `GET /health`, `GET /metrics`
 - Database tables required: optional `audit_logs`
 - Estimated complexity: Medium
 - Estimated development order: 15

---

## Low Priority

16) Analytics & Reporting Dashboards
 - Description: Build dashboards for business KPIs (applications by status, by university, conversion funnels) and scheduled reporting.
 - Why it is needed: Business insights and decision-making.
 - Dependencies: Stats endpoints, data warehouse or aggregated tables
 - Files affected: client/src/pages/SuperAdminDashboard.jsx, backend/controllers/statsController.js
 - Backend APIs required: `GET /api/stats/applications`, `GET /api/stats/universities`, `GET /api/stats/conversions`
 - Database tables required: aggregated tables or materialized views
 - Estimated complexity: Low
 - Estimated development order: 16

17) Internationalization (i18n)
 - Description: Prepare the frontend for multiple locales, extract static strings, and add locale switching.
 - Why it is needed: Broader market support and localization.
 - Dependencies: Frontend i18n library (react-intl or i18next), translated strings
 - Files affected: client/src/pages/* (text extraction), client/src/i18n (new)
 - Backend APIs required: none
 - Database tables required: none
 - Estimated complexity: Low
 - Estimated development order: 17

18) Accessibility & UX Polish
 - Description: Apply accessibility audits, fix semantic markup, ensure keyboard navigation and ARIA labels, and refine visual polish.
 - Why it is needed: Legal compliance, better usability, and improved user retention.
 - Dependencies: Frontend refactors, design inputs
 - Files affected: client/src/components/*, client/src/styles/*
 - Backend APIs required: none
 - Database tables required: none
 - Estimated complexity: Low
 - Estimated development order: 18

19) Deployment & Infra Automation
 - Description: Dockerize backend and client, define infra-as-code for staging and production, add CI/CD pipelines for build/test/deploy, and define secrets handling.
 - Why it is needed: Reproducible deployment and safer releases.
 - Dependencies: Docker, CI provider (GitHub Actions), cloud provider credentials
 - Files affected: Dockerfile(s) (new), .github/workflows/ci.yml (new), deployment scripts
 - Backend APIs required: none
 - Database tables required: none
 - Estimated complexity: Medium
 - Estimated development order: 19

20) Backups, DR & Maintenance Automation
 - Description: Scheduled DB backups, automated restore drills, and maintenance windows orchestration.
 - Why it is needed: Data safety and operational preparedness.
 - Dependencies: Backup storage, operational playbooks
 - Files affected: infra scripts, ops docs
 - Backend APIs required: none
 - Database tables required: none
 - Estimated complexity: Low
 - Estimated development order: 20

---

## Recommended Development Sequence

This sequence assumes a single shared repo and small-team iterative development. Numbers correspond to the "Estimated development order" above. Prioritize finishing the High Priority set before Medium, and ensure tests/CI are added early (task 9) so later PRs are validated automatically.

- 1 → Authentication & Authorization (1)
- 2 → Profiles API & Frontend Integration (2)
- 3 → File Uploads & Metadata Table (3)
- 4 → Applications Flow + Status History (4)
- 5 → Universities & Courses CRUD + Normalization (5)
- 6 → Frontend Auth Integration & Replace Mocks (6)
- 7 → Validation & Security Hardening (7)
- 8 → Email & Notification System (8)
- 9 → Tests: Unit and Integration (9)
- 10 → Database Migrations & Backup Strategy (10)
- 11 → Admin Dashboards & Role Mappings (11)
- 12 → Search, Filters & Pagination (12)
- 13 → Caching & Performance (13)
- 14 → API Contracts & OpenAPI Spec (14)
- 15 → Logging, Monitoring & Error Reporting (15)
- 16 → Analytics & Reporting Dashboards (16)
- 17 → Internationalization (17)
- 18 → Accessibility & UX Polish (18)
- 19 → Deployment & Infra Automation (19)
- 20 → Backups, DR & Maintenance Automation (20)

Notes and Tips
 - Break large tasks into small PRs; each API addition should include tests and an OpenAPI doc fragment.
 - Run migrations and seeds in staging before production. Use feature flags where behavioural changes affect many users.
 - Prefer incremental schema changes that are backwards compatible (add columns before migrating writes).
 - Maintain a staging environment that mirrors production to validate uploads, email deliveries, and file storage.

---

If you want, I can now generate a prioritized backlog of small PR-sized tasks derived from this roadmap (analysis-only).
