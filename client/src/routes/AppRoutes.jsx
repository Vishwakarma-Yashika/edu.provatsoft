import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/Login";

import MainLayout from "../layouts/MainLayout";
import StudentHome from "../pages/StudentHome";
import StudentRegister from "../pages/StudentRegister";
import InstituteRegister from "../pages/InstituteRegister";

import ExploreUniversities from "../pages/ExploreUniversities";
import UniversityDetails from "../pages/UniversityDetails";

import StudentDashboard from "../pages/StudentDashboard";
import StudentApplications from "../pages/StudentApplications";
import StudentProfile from "../pages/StudentProfile";
import StudentLayout from "../layouts/StudentLayout";
import Consultation from "../pages/Consultation";


import SuperAdminDashboard from "../pages/SuperAdminDashboard";

import ProtectedRoute from "../components/ProtectedRoute";

import ForgotPassword from "../pages/ForgotPassword";
import VerifyOtp from "../pages/VerifyOtp";
import ResetPassword from "../pages/ResetPassword";
import ExploreCourses from "../pages/ExploreCourses";
import TalkToExpert from "../pages/TalkToExpert";
import Contact from "../pages/Contact";
import About from "../pages/About";

import KnowMore from "../pages/KnowMore";
import ApplyUniversity from "../pages/ApplyUniversity";
import ApplicationPayment from "../pages/ApplicationPayment";
import ApplicationConfirmation from "../pages/ApplicationConfirmation";
import ApplicationDownload from "../pages/ApplicationDownload";



import SuperAdminUniversities from "../pages/superadmin/UniversitiesManagement";
import SuperAdminStudents from "../pages/superadmin/Students";
import SuperAdminApplications from "../pages/superadmin/Applications";
import SuperAdminConsultations from "../pages/superadmin/Consultations";
import SuperAdminLeads from "../pages/superadmin/Leads";
import SuperAdminActivityLog from "../pages/superadmin/ActivityLogs";
import SuperAdminAnalytics from "../pages/superadmin/Analytics";
import SuperAdminLoginLogs from "../pages/superadmin/LoginLogs";
import SuperAdminProfile from "../pages/superadmin/Profile";
import SuperAdminSettings from "../pages/superadmin/Settings";
import SuperAdminLayout from "../layouts/SuperAdminLayout";



import UniversityAdminLayout from "../layouts/UniversityAdminLayout";

import UniversityDashboard from "../pages/UniversityDashboard";
import UniversityApplications from "../pages/UniversityApplications";

import UniversityProfile from "../pages/UniversityAdmin/UniversityProfile";
import UniversityCourses from "../pages/UniversityAdmin/UniversityCourses";
import UniversitySettings from "../pages/UniversityAdmin/UniversitySettings";




function AppRoutes() {
    return (
        <Routes element={<MainLayout />}>

            {/* PUBLIC ROUTES */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />

            <Route path="/register" element={<StudentRegister />} />
            <Route path="/register/institute" element={<InstituteRegister />} />

            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/verify-otp" element={<VerifyOtp />} />
            <Route path="/reset-password" element={<ResetPassword />} />

            <Route path="/explore-universities" element={<ExploreUniversities />} />
            <Route path="/university/:id" element={<UniversityDetails />} />
            <Route path="/courses" element={<ExploreCourses />} />
            <Route path="/courses/:id" element={<KnowMore />} />


            {/* Consultation (public) */}
            <Route path="/consultation" element={<Consultation />} />
            <Route path="/talk-to-expert" element={<TalkToExpert />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<About />} />

            {/* STUDENT */}
            <Route
                path="/student"
                element={
                    <ProtectedRoute role="student">
                        <StudentLayout />
                    </ProtectedRoute>
                }
            >
                <Route path="home" element={<StudentHome />} />
                <Route path="dashboard" element={<StudentDashboard />} />
                <Route path="explore" element={<ExploreUniversities />} />
                <Route path="courses" element={<ExploreCourses />} />
                <Route path="courses/:id" element={<KnowMore />} />
                <Route path="consultation" element={<Consultation />} />
                <Route path="applications" element={<StudentApplications />} />
                <Route path="apply/:id" element={<ApplyUniversity />} />
                <Route
                    path="application/:applicationId/payment"
                    element={<ApplicationPayment />}
                />

                <Route
                    path="application/:applicationId/confirmation"
                    element={<ApplicationConfirmation />}
                />

                <Route
                    path="application/:applicationId/download"
                    element={<ApplicationDownload />}
                />
                <Route path="profile" element={<StudentProfile />} />
                <Route index element={<StudentHome />} />
            </Route>

            <Route
                path="/university-dashboard"
                element={
                    <ProtectedRoute role="university">
                        <UniversityAdminLayout />
                    </ProtectedRoute>
                }
            >

                <Route
                    index
                    element={<UniversityDashboard />}
                />

                <Route
                    path="applications"
                    element={<UniversityApplications />}
                />

                <Route
                    path="profile"
                    element={<UniversityProfile />}
                />

                <Route
                    path="courses"
                    element={<UniversityCourses />}
                />

                <Route
                    path="settings"
                    element={<UniversitySettings />}
                />

            </Route>

            <Route
                path="/super-admin-dashboard"
                element={
                    <ProtectedRoute role="superadmin">
                        <SuperAdminLayout />
                    </ProtectedRoute>
                }
            >
                <Route index element={<SuperAdminDashboard />} />

                <Route path="universities" element={<SuperAdminUniversities />} />
                <Route path="students" element={<SuperAdminStudents />} />
                <Route path="applications" element={<SuperAdminApplications />} />
                <Route path="consultations" element={<SuperAdminConsultations />} />
                <Route path="leads" element={<SuperAdminLeads />} />
                <Route path="activity" element={<SuperAdminActivityLog />} />
                <Route path="analytics" element={<SuperAdminAnalytics />} />
                <Route path="login-logs" element={<SuperAdminLoginLogs />} />
                <Route path="profile" element={<SuperAdminProfile />} />
                <Route path="settings" element={<SuperAdminSettings />} />
            </Route>

        </Routes >
    );
}

export default AppRoutes;