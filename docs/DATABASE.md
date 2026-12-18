# Ideal Database Design — Edu.ProvatSoft

This document infers the ideal relational database schema for the application based on implemented features and workflows. It compares the ideal design to the current implementation, lists missing tables/relationships/constraints, maps backend API usages, and provides a recommended implementation roadmap.

NOTE: Analysis-only — no changes to source code or database were made.

---

OVERVIEW
- Database type: Relational SQL (MySQL 8.0+ recommended for JSON support and modern features).
- Design goals: clear normalization, auditability (application status history), file metadata, role-based access control, scale-friendly indexes, and graceful migration from current denormalized fields (e.g., `available_courses` JSON) to normalized tables when needed.

---

IDEAL TABLES (detailed)

1) `roles`
- Purpose: canonical list of roles and metadata.
- Columns:
  - `id` INT UNSIGNED AUTO_INCREMENT
  - `name` VARCHAR(50) NOT NULL UNIQUE -- e.g., 'student','university_admin','super_admin'
  - `description` VARCHAR(255) NULL
  - `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
- PK: `id`
- FKs: none
- Relationships: one-to-many to `users` (`users.role_id`)
- Indexes: unique index on `name`
- Validation: `name` must be one of allowed values

2) `users`
- Purpose: authentication and global user identity (students, admins, super admins).
- Columns:
  - `id` INT UNSIGNED AUTO_INCREMENT
  - `email` VARCHAR(255) NOT NULL UNIQUE
  - `password_hash` VARCHAR(255) NOT NULL
  - `name` VARCHAR(255) NULL
  - `role_id` INT UNSIGNED NOT NULL
  - `is_active` TINYINT(1) DEFAULT 1
  - `is_verified` TINYINT(1) DEFAULT 0
  - `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  - `updated_at` TIMESTAMP NULL
- PK: `id`
- FKs: `role_id` → `roles.id` ON UPDATE CASCADE ON DELETE RESTRICT
- Relationships: one-to-one to `student_profiles` (for students), one-to-many to `application_status_history.changed_by` and `applications` (if student creates applications)
- Indexes: unique on `email`, index on `role_id`
- Validation: email format, password min length on application level

3) `student_profiles`
- Purpose: extended profile for student users.
- Columns:
  - `id` INT UNSIGNED AUTO_INCREMENT
  - `user_id` INT UNSIGNED NOT NULL UNIQUE
  - `first_name`, `last_name` VARCHAR(120)
  - `phone` VARCHAR(32) NULL
  - `address` TEXT NULL
  - `country` VARCHAR(100) NULL
  - `ssc`, `hsc`, `bachelor` VARCHAR(50) NULL
  - `target_course` VARCHAR(255) NULL
  - `target_country` VARCHAR(100) NULL
  - `intake` VARCHAR(50) NULL
  - `additional_info` TEXT NULL
  - `created_at`, `updated_at` TIMESTAMPs
- PK: `id`
- FKs: `user_id` → `users.id` ON DELETE CASCADE
- Relationships: 1:1 with `users`.
- Indexes: index on `user_id`
- Validation: `user_id` must reference existing student user and `role_id` should be student (enforced at app-level or DB trigger)

4) `universities`
- Purpose: store university profiles and basic metadata.
- Columns:
  - `id` INT UNSIGNED AUTO_INCREMENT
  - `name` VARCHAR(255) NOT NULL
  - `slug` VARCHAR(255) NULL UNIQUE
  - `location` VARCHAR(255) NULL
  - `description` TEXT NULL
  - `rating` DECIMAL(3,2) NULL
  - `fees` VARCHAR(255) NULL
  - `is_verified` TINYINT(1) DEFAULT 0
  - `created_at`, `updated_at` TIMESTAMP
- PK: `id`
- FKs: none (see `university_admins` relationship)
- Relationships: one-to-many to `courses`, one-to-many to `applications`.
- Indexes: index on `name`, unique on `slug`, fulltext on `description` (optional)
- Validation: `name` required

5) `university_admins` (or `university_users`)
- Purpose: link users to universities they manage (many-to-many if needed).
- Columns:
  - `id` INT AUTO_INCREMENT
  - `user_id` INT UNSIGNED NOT NULL
  - `university_id` INT UNSIGNED NOT NULL
  - `role` VARCHAR(50) NULL -- optional per-university role
  - `created_at` TIMESTAMP
- PK: `id` (or composite PK `user_id, university_id`)
- FKs: `user_id` → `users.id` ON DELETE CASCADE, `university_id` → `universities.id` ON DELETE CASCADE
- Relationships: many-to-many between `users` and `universities`
- Indexes: unique composite on (`user_id`,`university_id`)

6) `courses`
- Purpose: normalized course entries tied to universities (separate from `available_courses` JSON)
- Columns:
  - `id` INT AUTO_INCREMENT
  - `university_id` INT UNSIGNED NOT NULL
  - `name` VARCHAR(255) NOT NULL
  - `level` VARCHAR(64) NULL (UG/PG)
  - `duration` VARCHAR(64) NULL
  - `fees` VARCHAR(255) NULL
  - `syllabus_url` VARCHAR(512) NULL
  - `created_at`, `updated_at` TIMESTAMP
- PK: `id`
- FKs: `university_id` → `universities.id` ON DELETE CASCADE
- Indexes: index on `university_id`, fulltext on `name` if needed

7) `applications`
- Purpose: store student applications to programs/universities.
- Columns:
  - `id` INT AUTO_INCREMENT
  - `student_id` INT UNSIGNED NOT NULL (references `users.id`)
  - `university_id` INT UNSIGNED NOT NULL
  - `course_id` INT NULL
  - `course_name` VARCHAR(255) NULL -- fallback
  - `sop` TEXT NULL
  - `applicant_name` VARCHAR(255) NULL
  - `applicant_email` VARCHAR(255) NULL
  - `phone` VARCHAR(32) NULL
  - `marks_10` VARCHAR(50) NULL
  - `marks_12` VARCHAR(50) NULL
  - `address` TEXT NULL
  - `marksheet_path` VARCHAR(512) NULL
  - `id_proof_path` VARCHAR(512) NULL
  - `photo_path` VARCHAR(512) NULL
  - `status` ENUM('Pending','Review','Accepted','Rejected','Cancelled') DEFAULT 'Pending'
  - `applied_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  - `updated_at` TIMESTAMP
- PK: `id`
- FKs: `student_id` → `users.id` ON DELETE CASCADE; `university_id` → `universities.id` ON DELETE CASCADE; `course_id` → `courses.id` ON DELETE SET NULL
- Indexes: index on `student_id`, `university_id`, composite index (`university_id`,`status`), index on `status`, index on `applied_at`
- Validation: `student_id`, `university_id`, `sop` required (enforced by app and DB CHECK constraints where available)

8) `application_status_history`
- Purpose: record status changes for applications (audit trail).
- Columns:
  - `id` INT AUTO_INCREMENT
  - `application_id` INT UNSIGNED NOT NULL
  - `old_status` VARCHAR(64) NULL
  - `new_status` VARCHAR(64) NOT NULL
  - `changed_by` INT UNSIGNED NULL (user id of admin/student)
  - `notes` TEXT NULL
  - `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
- PK: `id`
- FKs: `application_id` → `applications.id` ON DELETE CASCADE; `changed_by` → `users.id` ON DELETE SET NULL
- Indexes: index on `application_id`, index on `created_at`

9) `files` (or `documents`)
- Purpose: store metadata for uploaded files and support access control.
- Columns:
  - `id` INT AUTO_INCREMENT
  - `application_id` INT NULL
  - `uploaded_by` INT NULL
  - `file_type` VARCHAR(64)
  - `path` VARCHAR(1024) NOT NULL
  - `mime_type` VARCHAR(128) NULL
  - `size` INT NULL
  - `created_at` TIMESTAMP
- PK: `id`
- FKs: `application_id` → `applications.id` ON DELETE CASCADE; `uploaded_by` → `users.id` ON DELETE SET NULL
- Indexes: index on `application_id`

10) `otp_store` (optional persistent OTPs)
- Purpose: persistent short-lived OTPs for password reset (avoid in-memory lost OTPs)
- Columns:
  - `id` INT AUTO_INCREMENT
  - `email` VARCHAR(255) NOT NULL
  - `otp` VARCHAR(10) NOT NULL
  - `expires_at` DATETIME NOT NULL
  - `created_at` TIMESTAMP
- PK: `id`
- Indexes: index on `email`, TTL via scheduled job

11) `consultations` / `leads`
- Purpose: track consultation requests, leads from public forms, and outcomes.
- Columns include lead metadata, status, assigned_to (user), created_at, notes.
- Relationships: link to `users` and optionally `applications`.

12) `notifications`
- Purpose: persistent notifications for users (application status change, messages)
- Columns: `id`, `user_id`, `type`, `payload` (JSON), `is_read` TINYINT, `created_at`.
- FKs: `user_id` → `users.id`

13) `audit_logs`
- Purpose: store administrative actions, critical system events.

14) `settings` (optional)
- Purpose: site-level or per-university settings.

---

CURRENT IMPLEMENTATION VS IDEAL

- `users`: Exists. Current code references `users` table in `authController.js`. Columns likely include `id`, `name`, `email`, `password`, `role`. Current issues: role is stored as free-text and normalized in code; recommend `roles` table and `role_id` FK.
  - Status: Exists but Needs Refactoring (normalize role into `roles` table, rename `password`→`password_hash`, add timestamps and `is_verified`)

- `student_profiles`: Exists (inserted on registration in `authController.register`).
  - Status: Exists but Needs Refactoring (ensure 1:1 with `users`, move student-specific fields here; add indexes and timestamps)

- `universities`: Exists (db-schema.sql and `universityRoutes.js`). `available_courses` is currently a JSON column or TEXT per migration.
  - Status: Exists but Needs Refactoring (normalize into `courses` table for richer course metadata; add `is_verified`, slug, timestamps)

- `applications`: Exists (controller inserts into `applications`). `applications` currently has been altered to add many columns (applicant info and file paths).
  - Status: Exists but Needs Refactoring (introduce `course_id` FK, move file metadata into `files` table, enforce FK constraints)

- `application_status_history`: Exists (controller uses it to record history)
  - Status: Exists and largely Complete (ensure FK constraints and timestamps exist)

- `files` / `documents`: Missing Completely — currently file paths are stored inline in `applications` columns (`marksheet_path`, `id_proof_path`, `photo_path`). Better to store in a `files` table for metadata and reuse.

- `courses`: Missing Completely — currently courses are stored in `available_courses` JSON or various column names; a normalized `courses` table is recommended.

- `roles`: Missing Completely — role values are free-text in `users`. Add `roles` table for canonical roles.

- `university_admins` (mapping): Missing Completely — no explicit mapping between users and universities; needed for multi-admin support.

- `otp_store`: Missing Completely — current implementation uses in-memory `otpStore` object in `authController`. Add persistent OTP store with expiration.

- `notifications`, `audit_logs`, `settings`, `consultations/leads`: Missing Completely — frontend pages and backend controllers reference consultations/leads (superadmin pages), but no normalized tables implemented yet.

MISCELLANEOUS
- Current DB schema in `db-schema.sql` adds columns and sample data but stops short of adding FK constraints, unique constraints, or indexes in many places. The code manually handles normalization for `available_courses` and various possible column names.

---

MISSING TABLES (summary)
- `roles`
- `courses`
- `files` (documents)
- `university_admins` (mapping)
- `notifications`
- `otp_store` (persistent)
- `audit_logs`
- `consultations` / `leads` (if lead management is required)
- `settings`

---

MISSING RELATIONSHIPS AND CONSTRAINTS
- Add foreign key constraints:
  - `student_profiles.user_id` → `users.id` (ON DELETE CASCADE)
  - `applications.student_id` → `users.id` (ON DELETE CASCADE)
  - `applications.university_id` → `universities.id` (ON DELETE CASCADE)
  - `applications.course_id` → `courses.id` (ON DELETE SET NULL)
  - `application_status_history.application_id` → `applications.id` (ON DELETE CASCADE)
  - `application_status_history.changed_by` → `users.id` (ON DELETE SET NULL)
  - `files.application_id` → `applications.id`
  - `university_admins.user_id` → `users.id`, `university_admins.university_id` → `universities.id`
- Add unique/other constraints:
  - `users.email` UNIQUE
  - `universities.slug` UNIQUE
  - `university_admins` unique composite (`user_id`,`university_id`)
- Add indexes:
  - `applications.status`, `applications.applied_at`, `applications.university_id`
  - `users.role_id`, `users.email`
  - fulltext index on `universities.description` for search (optional)

---

BACKEND CONNECTIONS (table → backend APIs & frontend pages)

- `users`:
  - Backend APIs: `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/reset-password`.
  - Frontend pages: `StudentRegister.jsx`, `InstituteRegister.jsx`, `Login.jsx`, `ResetPassword.jsx`.
  - CRUD: Create (register), Read (login returns user), Update (password reset), Delete (admin delete - not implemented yet)

- `student_profiles`:
  - Backend APIs: ideally `GET /api/profiles/:userId`, `PUT /api/profiles/:userId` (missing)
  - Frontend pages: `StudentProfile.jsx`, registration page writes initial row.
  - CRUD: Create on registration, Read/Update missing.

- `universities`:
  - Backend APIs: `GET /api/universities`, `GET /api/universities/:id` (exists). Missing: POST/PUT/DELETE for admin editing.
  - Frontend pages: `ExploreUniversities.jsx`, `UniversityDetails.jsx`, admin pages.
  - CRUD: Read exists, Create/Update/Delete missing.

- `courses`:
  - Backend APIs: ideally `GET /api/universities/:id/courses`, `POST/PUT/DELETE /api/universities/:id/courses` (missing)
  - Frontend pages: `UniversityDetails.jsx` (displays courses), `UniversityCourses.jsx` (admin editing UI)

- `applications`:
  - Backend APIs: `POST /api/applications/apply`, `GET /api/applications/my`, `GET /api/applications/all`, `PUT /api/applications/status/:id` (exists), `GET /api/applications/history/:id`
  - Frontend pages: `ApplyUniversity.jsx`, `StudentApplications.jsx`, `UniversityApplications.jsx`, super-admin applications page
  - CRUD: Create (apply) implemented, Read implemented, Update status implemented, Delete not implemented (optional)

- `application_status_history`:
  - Backend APIs: `GET /api/applications/history/:id`, used by status update flow
  - Frontend pages: `StudentApplications.jsx` (timeline), `UniversityApplications.jsx` details

- `files`:
  - Backend APIs: `POST /api/applications/apply` currently stores file paths in `applications`. Ideal: file endpoints for retrieval and deletion.
  - Frontend pages: `ApplyUniversity.jsx`, admin download links.

- `otp_store`:
  - Backend APIs: `POST /api/auth/send-otp`, `POST /api/auth/verify-otp` (currently use in-memory store)
  - Frontend pages: `ForgotPassword.jsx`, `VerifyOtp.jsx`.

---

DATA FLOW (high-level)
- Student flow:
  - Student registers (`users` + `student_profiles`) → logs in (`users`, JWT) → browses `universities` → views `UniversityDetails` (GET `/api/universities/:id`) → fills `ApplyUniversity` form and uploads documents → POST `/api/applications/apply` → new row in `applications`, files metadata in `files` → application status tracked via `application_status_history`.
- University Admin flow:
  - University admin account is created and linked to `universities` via `university_admins` → logs in → GET `/api/applications/all` filtered by their `university_id` → review apps → `PUT /api/applications/status/:id` writes to `applications` and inserts `application_status_history`.
- Super Admin flow:
  - Super admin accesses aggregated endpoints (`/api/applications/stats/*`) → views analytics and verifies universities/admins via admin CRUD endpoints (when implemented) → sets `universities.is_verified` and `users.is_verified`.

---

DATABASE IMPLEMENTATION ROADMAP (recommended order)
1. Create foundational tables: `roles`, `users` (with unique email, password_hash, timestamps), `student_profiles` (1:1 with users).
2. Create core domain tables: `universities`, `courses` (normalized), `university_admins` mapping.
3. Create application workflow tables: `applications`, `application_status_history`.
4. Add `files` table to centralize uploaded file metadata and migrate file path columns from `applications` into `files`.
5. Add `otp_store` (or Redis-based ephemeral store) and migrate OTP logic from in-memory object.
6. Add `notifications`, `audit_logs`, `consultations/leads` as optional features.
7. Add constraints and indexes: foreign keys, UNIQUE on `users.email`, composite indexes, fulltext indexes where appropriate.
8. Create stored procedures or triggers (optional) for cascade clean-up, maintaining denormalized counters, or TTL for OTPs.

Migration considerations:
- Backfill `roles` from existing free-text `users.role` values, map to canonical role IDs.
- Migrate `available_courses` JSON into `courses` rows per university (if detailed course CRUD is required). Maintain `available_courses` as denormalized fallback during migration.
- Move `marksheet_path`, `id_proof_path`, and `photo_path` from `applications` into `files` with `application_id` references.

---

CONCLUSION
- The current implementation provides essential tables and endpoints to run the platform but relies on denormalized fields and in-memory stores (OTP) that limit scalability and maintainability. The ideal schema normalizes courses, files, and roles, adds explicit mappings for university admins, and introduces persistent OTPs and notifications. Follow the provided roadmap to incrementally migrate the live database while preserving backwards compatibility (keep existing denormalized columns until consumers are updated).

---

If you want, I can produce a set of SQL CREATE TABLE statements and migration plan drafts (analysis-only, no execution) to implement this ideal schema — or a prioritized backlog of API changes needed to use each new table.
