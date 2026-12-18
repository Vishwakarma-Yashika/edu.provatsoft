# API Mapping — Edu.ProvatSoft (frontend → backend)

This document lists every backend API required by frontend pages, with HTTP method, authentication, request/response shape, DB tables used, validation, and current status (Already Exists / Partially Exists / Missing). It also identifies dummy data that should become API calls, unused APIs, and duplicates.

Notes:
- "Current Status" refers to the codebase in the repository (`backend/` routes and controllers).
- Where the frontend uses local static data, the mapping lists the API the page should call.

---

PAGE: Home (`/`)
- Purpose: landing page; show featured universities, announcements, features, success images
- APIs required:
  1) GET /api/universities
     - Method: GET
     - Auth: No
     - Request: query params (optional): `search`, `location`, `course`, `limit`, `offset`
     - Response: Array of university objects: [{ id, university_name (name), location, description, rating, fees, available_courses }] (normalized by backend)
     - DB tables: `universities`
     - Validation: none server-side beyond query param sanitization
     - Current Status: Already Exists (`backend/routes/universityRoutes.js` implements GET `/`)

  2) (Optional) GET /api/announcements (not implemented)
     - For dynamic announcements instead of static array
     - Current Status: Missing

Dummy data → API: Featured universities, announcements, success images, features should be served by APIs or central `data/` fixtures.

---

PAGE: Explore Universities (`/explore-universities`, `/student/explore`)
- Purpose: Search, filter and list universities
- APIs required:
  1) GET /api/universities
     - See Home above (supports search, location, course)
     - Current Status: Already Exists

  2) (Optional) GET /api/universities/:id/courses or use `available_courses` from GET /api/universities
     - Method: GET
     - Auth: No
     - Response: [{ id, name, level, duration, fees, syllabus_url }]
     - DB tables: `courses` (ideal) or `universities.available_courses`
     - Current Status: Missing (backend returns `available_courses` via normalization from `universities`, but no dedicated `courses` endpoints)

Dummy data → API: This page currently uses a static inline `universities` array and must be switched to call `GET /api/universities`.

---

PAGE: University Details (`/university/:id`)
- Purpose: Show detailed profile, programs, fees, facilities, apply CTA
- APIs required:
  1) GET /api/universities/:id
     - Method: GET
     - Auth: No
     - Request: path param `id`
     - Response: single university object: { id, university_name (name), location, description, rating, fees, available_courses OR courses[], facilities[], eligibility[], about, costOfLiving }
     - DB tables: `universities` (+ `courses` if normalized)
     - Validation: `id` numeric, existence check
     - Current Status: Already Exists (`backend/routes/universityRoutes.js` implements GET `/:id` and normalization)

  2) (Optional) GET /api/universities/:id/syllabus/:courseId
     - Method: GET
     - Auth: No or auth required depending on access
     - Response: { courseId, syllabus: string | url }
     - DB tables: `courses`, `syllabi` (missing)
     - Current Status: Missing

Note: `UniversityDetails.jsx` already calls `api.get('/universities/:id')` and handles fallbacks.

---

PAGE: Explore Courses (`/courses`, `/courses/:id`)
- Purpose: show list of courses and course details
- APIs required:
  1) GET /api/courses (or GET /api/universities?course=...)
     - Method: GET
     - Auth: No
     - Response: [{ id, name, university_id, level, duration, fees, syllabus_url }]
     - DB tables: `courses` (ideal)
     - Current Status: Missing (frontend uses static `coursesData`)

  2) GET /api/courses/:id
     - Current Status: Missing

Dummy data → API: `ExploreCourses.jsx` uses `coursesData` static array.

---

PAGE: Apply to University (`/student/apply/:id`)
- Purpose: Submit application with documents
- APIs required:
  1) POST /api/applications/apply
     - Method: POST (multipart/form-data)
     - Auth: Yes (student authenticated)
     - Request body: FormData with fields: `student_id` (or token-derived), `university_id`, `course_id` or `course_name`, `sop`, optional applicant fields (`applicant_name`, `phone`, `applicant_email`, `marks_10`, `marks_12`, `address`), files: `marksheet`, `idProof`, `photo`
     - Response: { message, applicationId }
     - DB tables: `applications` (and `files` if refactored)
     - Validation: `student_id`, `university_id`, `sop` required; file size/type checks server-side
     - Current Status: Already Exists (`backend/routes/applicationRoutes.js` and `applicationController.apply` implement this; uses `multer` when installed)

Notes: Frontend `ApplyUniversity.jsx` must send FormData and include Authorization header; server currently accepts request without token middleware on apply route (it's not protected in router). Verify whether apply should require authenticateToken (recommend to require).

---

PAGE: Student Applications (`/student/applications`)
- Purpose: List student's applications and progress
- APIs required:
  1) GET /api/applications/my
     - Method: GET
     - Auth: Yes (student)
     - Request: Authorization header
     - Response: [{ id, university (name), course, sop, status, status_changed_at, applied_at }]
     - DB tables: `applications`, `universities`, `application_status_history`
     - Validation: authenticated user must match student id
     - Current Status: Already Exists on backend (`applicationController.getMyApplications`) but frontend currently uses static mock array; there is a commented-out fetch

  2) GET /api/applications/history/:id
     - Method: GET
     - Auth: Yes
     - Response: [{ id, application_id, previous_status, new_status, changed_by, changed_at }]
     - DB tables: `application_status_history`
     - Current Status: Already Exists

Dummy data → API: `StudentApplications.jsx` uses a hard-coded `applications` array.

---

PAGE: Student Profile (`/student/profile`)
- Purpose: View and edit profile
- APIs required:
  1) GET /api/profiles/:userId
     - Method: GET
     - Auth: Yes
     - Response: `{ user: {...}, profile: {...} }` (fields: first_name, last_name, phone, address, ssc,hsc,bachelor,target_course,target_country,intake,additionalInfo)
     - DB tables: `users`, `student_profiles`
     - Validation: auth and ownership
     - Current Status: Missing (backend registers a `student_profiles` row on register but provides no GET/PUT endpoints)

  2) PUT /api/profiles/:userId
     - Method: PUT
     - Auth: Yes
     - Request body: profile fields to update
     - Response: updated profile
     - Current Status: Missing

---

PAGE: Login / Register / OTP / Reset
- Purpose: Authentication flows
- APIs required (backend has these):
  1) POST /api/auth/register
     - Method: POST
     - Auth: No
     - Request body: { name, email, password, role, fullName, address, phone, ssc, hsc, bachelor, lastQualification, targetCourse, targetCountry, intake, additionalInfo }
     - Response: { message }
     - DB tables: `users`, `student_profiles`
     - Validation: unique email, password length, email format
     - Current Status: Already Exists (`authController.register`) — note: inserts `student_profiles` regardless of role

  2) POST /api/auth/login
     - Method: POST
     - Auth: No
     - Request body: { email, password }
     - Response: { message, user: { id, name, email, role }, token }
     - DB tables: `users`
     - Validation: email/password required
     - Current Status: Already Exists

  3) POST /api/auth/send-otp
     - Method: POST
     - Auth: No
     - Request body: { email }
     - Response: { message }
     - Current Status: Already Exists (OTP stored in-memory `otpStore`)

  4) POST /api/auth/verify-otp
     - Method: POST
     - Auth: No
     - Request body: { email, otp }
     - Response: { message }
     - Current Status: Already Exists

  5) POST /api/auth/reset-password
     - Method: POST
     - Auth: No (requires OTP verification externally)
     - Request body: { email, password }
     - Response: { message }
     - Current Status: Already Exists

Notes: OTP storage is in-memory; recommend persistent OTP store or short-lived cache.

---

PAGE: Consultation / TalkToExpert / Contact
- Purpose: collect leads, book consultations
- APIs required:
  1) POST /api/consultations (or /api/leads)
     - Method: POST
     - Auth: No (public) or optional when logged-in
     - Request body: { name, email, phone, message, preferred_time, user_id? }
     - Response: { message, leadId }
     - DB tables: `consultations`/`leads` (missing)
     - Validation: email/phone required
     - Current Status: Missing (frontend uses static arrays and no API calls)

---

PAGE: University Admin — Applications / Dashboard
- Purpose: review applications, change status, view university stats
- APIs required (backend has most):
  1) GET /api/applications/all
     - Method: GET
     - Auth: Yes (university_admin OR super_admin)
     - Response: [{ id, student_name, email, university_name, course_name, phone, sop, status, applied_at, marks_10, marks_12, address }]
     - DB tables: `applications`, `users`, `universities`
     - Current Status: Already Exists (authorized routes)

  2) PUT /api/applications/status/:id
     - Method: PUT
     - Auth: Yes (university_admin OR super_admin)
     - Request body: { status }
     - Response: { message, previousStatus, newStatus }
     - DB tables: `applications`, `application_status_history`
     - Validation: status in allowed set
     - Current Status: Already Exists (transactional with history insertion)

  3) GET /api/applications/stats/university and /api/applications/stats/status
     - Method: GET
     - Auth: Yes (super_admin for some)
     - Response: aggregates
     - Current Status: Already Exists

Missing admin APIs: `POST/PUT /api/universities` for university editing/creation, `GET/PUT /api/university/:id/courses` for course management — Missing

---

PAGE: Super Admin — Dashboard / Management
- Purpose: global analytics, manage universities/users
- APIs required:
  1) GET /api/applications/stats/status (exists, super_admin)
  2) GET /api/applications/stats/university (exists, super_admin)
  3) Admin CRUD: POST/PUT/DELETE /api/universities, /api/users (Missing)

Frontend super-admin pages currently use mocked data; stats endpoints exist but are not wired.

---

SUMMARY: Dummy data that should become API calls
- `ExploreUniversities.jsx` and `Universities.jsx` static arrays (4 entries each)
- `AnnouncementBar.jsx` announcements array
- `AdmissionJourney.jsx` steps
- `StudentApplications.jsx` mock applications array
- Super-admin pages' `statsData` and `activities`
- `Features.jsx`, `Succesimages.jsx` gallery data
- `ExploreCourses.jsx` `coursesData`

APIs present on backend but currently unused by frontend
- `GET /api/universities` — exists; not used by `ExploreUniversities.jsx` (frontend uses static data)
- `GET /api/applications/stats/*` — exists; super-admin pages use mocked data instead

Duplicate APIs (observed)
- None exact; but backend normalizes multiple column shapes for university courses and fees — this is duplication in data representation rather than duplicate endpoints.

---

RECOMMENDATIONS
- Immediately wire `ExploreUniversities.jsx` and `Universities.jsx` to `GET /api/universities`.
- Switch `StudentApplications.jsx` to call `GET /api/applications/my` and show live data.
- Add `GET/PUT` profile endpoints and wire `StudentProfile.jsx`.
- Decide whether `POST /api/applications/apply` should require authentication (recommended) and update frontend accordingly.
- Implement `courses` endpoints if finer-grained course management is required.

---

If you want, I can generate a prioritized list of frontend PRs to swap static fixtures for API calls and an API contract (OpenAPI-style) for backend endpoints — analysis-only drafts.
