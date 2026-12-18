**Frontend Inventory — Edu.ProvatSoft (client/src)**

This document inventories pages, layouts, components, routes, data and shared utilities found in the frontend workspace and notes integration status (dummy data, API usage, / inconsistencies).

**Routes**
- **App router:** [client/src/routes/AppRoutes.jsx](client/src/routes/AppRoutes.jsx#L1-L200) — Central route map. Public routes (Home, Login, Register, Explore, Courses, Contact, About, Consultation). Nested protected routes for `student` (uses `StudentLayout`), `university-dashboard` (uses `UniversityAdminLayout`) and `super-admin-dashboard` (uses `SuperAdminLayout`). Protection is handled by `ProtectedRoute` which checks `localStorage` for `token` and `role`.

**Layouts**
- [client/src/layouts/MainLayout.jsx](client/src/layouts/MainLayout.jsx#L1-L50) — Wraps `Navbar`, `Outlet`, and `Footer` for public pages.
- [client/src/layouts/StudentLayout.jsx](client/src/layouts/StudentLayout.jsx#L1-L300) — Student top nav, left navigation links, uses `Outlet` for nested student pages. Reads `user` from `localStorage`.
- [client/src/layouts/UniversityAdminLayout.jsx](client/src/layouts/UniversityAdminLayout.jsx#L1-L300) — Sidebar + topbar for university admin sections; `Outlet` for nested pages.
- [client/src/layouts/SuperAdminLayout.jsx](client/src/layouts/SuperAdminLayout.jsx#L1-L350) — Super-admin sidebar and content wrapper with nav items.

**Components (shared UI + utilities)**
- [client/src/components/Navbar.jsx](client/src/components/Navbar.jsx#L1-L200) — Top navigation for public site; uses `localStorage` user to conditionally navigate to student routes.
- [client/src/components/Footer.jsx](client/src/components/Footer.jsx#L1-L200) — Site footer with quick links and contact.
- [client/src/components/AnnouncementBar.jsx](client/src/components/AnnouncementBar.jsx#L1-L200) — Announcement ticker; uses a hard-coded `announcements` array (static/dummy content).
- [client/src/components/AdmissionJourney.jsx](client/src/components/AdmissionJourney.jsx#L1-L200) — Visual stepper for admission process; uses static `steps` array.
- [client/src/components/Universities.jsx](client/src/components/Universities.jsx#L1-L250) — University listing cards used on home or landing; uses inline static `universities` array (dummy data) and links to `/university/:id`.
- [client/src/components/ProtectedRoute.jsx](client/src/components/ProtectedRoute.jsx#L1-L80) — Protects routes based on `token` and `role` in `localStorage`.
- [client/src/components/DashboardLayout.jsx](client/src/components/DashboardLayout.jsx#L1-L200) — Generic dashboard wrapper with sidebar and logout; uses inline styles.
- [client/src/components/KPISection.jsx](client/src/components/KPISection.jsx#L1-L200) — KPI cards (visual); typically used in dashboards.
- [client/src/components/Features.jsx](client/src/components/Features.jsx#L1-L200) — Feature blocks; contains static `featureData`.
- [client/src/components/Succesimages.jsx](client/src/components/Succesimages.jsx#L1-L200) — Success/gallery component with static `galleryItems`.
- [client/src/components/Connections.jsx](client/src/components/Connections.jsx#L1-L200) — Connects users/partners (UI; CSS in repo).
- [client/src/components/TrustSection.jsx](client/src/components/TrustSection.jsx#L1-L200) — Trust/social proof section.
- [client/src/components/WhatsAppButton.jsx](client/src/components/WhatsAppButton.jsx#L1-L200) — Floating WhatsApp CTA; CSS under `styles/whatsapp.css`.

**Pages (complete inventory and notes)**
Note: each bullet shows file path, purpose summary, API/dummy status.
- [client/src/pages/Home.jsx](client/src/pages/Home.jsx#L1-L200) — Landing / home page. (Uses components like `Universities`, `AdmissionJourney`, `AnnouncementBar` with static arrays.)
- [client/src/pages/About.jsx](client/src/pages/About.jsx#L1-L200) — About page; contains static `galleryImages`.
- [client/src/pages/ApplyUniversity.jsx](client/src/pages/ApplyUniversity.jsx#L1-L200) — Application form/page used by students to apply; check form wiring to API (noted below).
- [client/src/pages/Consultation.jsx](client/src/pages/Consultation.jsx#L1-L200) — Consultation booking page; uses static `services` and `highlights` arrays.
- [client/src/pages/Contact.jsx](client/src/pages/Contact.jsx#L1-L200) — Contact page with static `contactMethods` and `features`.
- [client/src/pages/ExploreUniversities.jsx](client/src/pages/ExploreUniversities.jsx#L1-L400) — Searchable universities listing. Uses an inline static `universities` array (4 entries) and client-side filtering. (Static/dummy; no API calls.)
- [client/src/pages/ExploreCourses.jsx](client/src/pages/ExploreCourses.jsx#L1-L200) — Course explorer; contains `coursesData` static array.
- [client/src/pages/ForgotPassword.jsx](client/src/pages/ForgotPassword.jsx#L1-L200) — Forgot password UI; check for backend integration.
- [client/src/pages/ResetPassword.jsx](client/src/pages/ResetPassword.jsx#L1-L200) — Reset password UI.
- [client/src/pages/Login.jsx](client/src/pages/Login.jsx#L1-L200) — Login form; sets `token`/`role`/`user` in `localStorage` on success (inspect for API call usage).
- [client/src/pages/VerifyOtp.jsx](client/src/pages/VerifyOtp.jsx#L1-L200) — OTP verification UI.
- [client/src/pages/StudentRegister.jsx](client/src/pages/StudentRegister.jsx#L1-L200) — Student signup form; verify backend wiring.
- [client/src/pages/InstituteRegister.jsx](client/src/pages/InstituteRegister.jsx#L1-L200) — Institute signup form.
- [client/src/pages/StudentHome.jsx](client/src/pages/StudentHome.jsx#L1-L200) — Student landing/dashboard home; uses static `steps` and other UI blocks.
- [client/src/pages/StudentDashboard.jsx](client/src/pages/StudentDashboard.jsx#L1-L200) — Student dashboard (KPI and profile preview); contains `data` and `profileKeys` arrays (static)
- [client/src/pages/StudentApplications.jsx](client/src/pages/StudentApplications.jsx#L1-L300) — Student applications list. Initializes with a static `applications` array and includes a commented-out API fetch to `api.get('/student/applications')` — incomplete API integration (mocked).
- [client/src/pages/StudentProfile.jsx](client/src/pages/StudentProfile.jsx#L1-L200) — Profile page; contains `countries` and `countryCodes` static arrays for select fields.
- [client/src/pages/StudentDashboard.jsx](client/src/pages/StudentDashboard.jsx#L1-L200) — (See above) Student dashboard.
- [client/src/pages/StudentHome.jsx](client/src/pages/StudentHome.jsx#L1-L200) — (See above)
- [client/src/pages/SuperAdminDashboard.jsx](client/src/pages/SuperAdminDashboard.jsx#L1-L200) — Super admin landing; contains static `statsData` and `activities` arrays (mocked admin data).
- Super-admin pages (folder):
  - [client/src/pages/superadmin/UniversitiesManagement.jsx](client/src/pages/superadmin/UniversitiesManagement.jsx#L1-L200) — University management console (admin). Check for API calls.
  - [client/src/pages/superadmin/Students.jsx](client/src/pages/superadmin/Students.jsx#L1-L200) — Student management.
  - [client/src/pages/superadmin/Applications.jsx](client/src/pages/superadmin/Applications.jsx#L1-L200) — Applications list.
  - [client/src/pages/superadmin/Consultations.jsx](client/src/pages/superadmin/Consultations.jsx#L1-L200) — Consultations list.
  - [client/src/pages/superadmin/Leads.jsx](client/src/pages/superadmin/Leads.jsx#L1-L200) — Leads management.
  - [client/src/pages/superadmin/ActivityLogs.jsx](client/src/pages/superadmin/ActivityLogs.jsx#L1-L200) — Activity logs.
  - [client/src/pages/superadmin/Analytics.jsx](client/src/pages/superadmin/Analytics.jsx#L1-L200) — Analytics page with static `countryInsights`.
  - [client/src/pages/superadmin/LoginLogs.jsx](client/src/pages/superadmin/LoginLogs.jsx#L1-L200) — Login activity.
  - [client/src/pages/superadmin/Profile.jsx](client/src/pages/superadmin/Profile.jsx#L1-L200) — Admin profile.
  - [client/src/pages/superadmin/Settings.jsx](client/src/pages/superadmin/Settings.jsx#L1-L200) — Settings for super-admin.
- University-admin pages (folder `UniversityAdmin`):
  - [client/src/pages/UniversityAdmin/UniversityProfile.jsx](client/src/pages/UniversityAdmin/UniversityProfile.jsx#L1-L200) — University admin profile.
  - [client/src/pages/UniversityAdmin/UniversityCourses.jsx](client/src/pages/UniversityAdmin/UniversityCourses.jsx#L1-L200) — Course management for a university.
  - [client/src/pages/UniversityAdmin/UniversitySettings.jsx](client/src/pages/UniversityAdmin/UniversitySettings.jsx#L1-L200) — Settings.
- [client/src/pages/UniversityDetails.jsx](client/src/pages/UniversityDetails.jsx#L1-L400) — University detail page. This page calls backend API via `api.get('/universities/:id')` using [client/src/api/axios.js](client/src/api/axios.js#L1-L40) (real API integration). It also uses fallback static content when API fields are missing.
- [client/src/pages/UniversityDashboard.jsx](client/src/pages/UniversityDashboard.jsx#L1-L200) — University admin dashboard.
- [client/src/pages/UniversityApplications.jsx](client/src/pages/UniversityApplications.jsx#L1-L200) — University-side applications listing.
- [client/src/pages/TalkToExpert.jsx](client/src/pages/TalkToExpert.jsx#L1-L200) — Expert contact page.

**API / Data / Shared utilities**
- [client/src/api/axios.js](client/src/api/axios.js#L1-L50) — Axios instance with `baseURL: http://localhost:5000/api`.
- [client/src/data/universities.js](client/src/data/universities.js#L1-L100) — Static sample dataset (video listings) exported as `universities`.

**Styles**
- `client/src/styles/*` — Many page/component specific CSS files (e.g., `home.css`, `navbar.css`, `studentLayout.css`, `superadmin/*`). Styling approach is mixed: many pages use CSS files, while some admin/dashboard layouts use inline JS style objects (inconsistent style approach).

**Hooks / Context / Services**
- No custom React hooks or context providers discovered under `client/src/context` or a `hooks` folder in the current scan. (The workspace contains `src/context/` in the tree but no JS files were found there.)
- No `services` folder files detected (search returned no JS files under `client/src/services`).

**Integration status and issues found**
- Pages/components using hard-coded static data (candidates for backend integration):
  - [client/src/pages/ExploreUniversities.jsx](client/src/pages/ExploreUniversities.jsx#L1-L400)
  - [client/src/components/Universities.jsx](client/src/components/Universities.jsx#L1-L200)
  - [client/src/components/AnnouncementBar.jsx](client/src/components/AnnouncementBar.jsx#L1-L100)
  - [client/src/components/AdmissionJourney.jsx](client/src/components/AdmissionJourney.jsx#L1-L100)
  - [client/src/pages/StudentApplications.jsx](client/src/pages/StudentApplications.jsx#L1-L300) (initializes with mock `applications` and has a commented-out `api.get` fetch)
  - [client/src/pages/superadmin/*] (several admin pages use mock `statsData`, `activities`, and other static arrays)
  - [client/src/components/Features.jsx], [client/src/components/Succesimages.jsx], and several other UI components include static arrays.
- Pages with actual backend calls:
  - [client/src/pages/UniversityDetails.jsx](client/src/pages/UniversityDetails.jsx#L1-L400) — calls `api.get('/universities/:id')`.
  - A commented-out `api.get('/student/applications')` exists in [client/src/pages/StudentApplications.jsx](client/src/pages/StudentApplications.jsx#L1-L300).
- Styling approach inconsistency:
  - Many public pages use CSS files under `client/src/styles/`.
  - Admin layouts use inline JS style objects (see `SuperAdminLayout.jsx` and `UniversityAdminLayout.jsx`). Consider standardizing (CSS modules, Tailwind, or consistent inline styles).
- Naming / routing inconsistencies noticed:
  - Routes use hyphenated paths like `/super-admin-dashboard` and `/university-dashboard` while component names use PascalCase. This is normal but ensure consistent path patterns (e.g., prefer `/super-admin` or `/super-admin/dashboard`).
  - Some pages/components rely on `localStorage` keys (`token`, `role`, `user`) without a centralized auth service.

**Recommendations**
1. Replace static arrays with API calls or a small data-service layer that falls back to `data/` fixtures when the backend is unavailable. Centralize API usage via `client/src/api/axios.js` and a `services/` folder.
2. Add a `context/AuthContext` or a custom hook (`useAuth`) to centralize authentication, token/role handling, and make `ProtectedRoute` rely on that instead of raw `localStorage` reads.
3. Standardize styling (either CSS modules, a design system, or consistent inline styles) to reduce duplication and inconsistency.
4. Audit all admin pages under `client/src/pages/superadmin` for production-ready API integration (they contain mocked stats and lists).
5. Add a small set of integration tests or storybook entries for components currently using static data to prevent regressions when switching to real data.

---
Generated by automated frontend scan. If you want, I can:
- Replace page-level mocked arrays with service wrappers (create `client/src/services/*`) and wire one page to the backend as an example, or
- Create an `AuthContext` and update `ProtectedRoute` to use it.
