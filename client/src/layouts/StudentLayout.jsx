import { useNavigate, Outlet, NavLink } from "react-router-dom";
import "../styles/studentLayout.css";
import Footer from "../components/Footer";
import logo from "../assets/logo-provatsoft.png";

export default function StudentLayout() {
    const navigate = useNavigate();


    const user = JSON.parse(localStorage.getItem("user") || "{}");

    const name =
        user?.firstName ||
        user?.name ||
        user?.fullName ||
        "Student";

    const logout = () => {
        localStorage.clear();
        navigate("/login");
    };

    return (
        <div className="student-layout-root">

            <header className="student-topnav">
                <div className="nav-inner">

                    {/* BRAND */}
                    <div
                        className="brand"
                        onClick={() => navigate("/")}
                    >
                        <img
                            src={logo}
                            alt="Edu.ProvatSoft"
                            className="brand-logo"
                        />

                        <div className="brand-text">
                            <h3>Edu.ProvatSoft</h3>
                            <span>
                                Global Admissions & Career Guidance
                            </span>
                        </div>
                    </div>

                    {/* NAVIGATION */}
                    <nav className="nav-links">

                        <NavLink
                            to="/student/home"
                            className={({ isActive }) =>
                                isActive
                                    ? "nav-btn active"
                                    : "nav-btn"
                            }
                        >
                            Student Home
                        </NavLink>

                        <NavLink
                            to="/student/dashboard"
                            className={({ isActive }) =>
                                isActive
                                    ? "nav-btn active"
                                    : "nav-btn"
                            }
                        >
                            Dashboard
                        </NavLink>

                        <NavLink
                            to="/student/applications"
                            className={({ isActive }) =>
                                isActive
                                    ? "nav-btn active"
                                    : "nav-btn"
                            }
                        >
                            Applications
                        </NavLink>

                        <NavLink
                            to="/student/profile"
                            className={({ isActive }) =>
                                isActive
                                    ? "nav-btn active"
                                    : "nav-btn"
                            }
                        >
                            Profile
                        </NavLink>

                        <NavLink
                            to="/student/consultation"
                            className={({ isActive }) =>
                                isActive
                                    ? "nav-btn active"
                                    : "nav-btn"
                            }
                        >
                            Consultation
                        </NavLink>

                    </nav>

                    {/* RIGHT SECTION */}
                    <div className="nav-actions">

                        <div
                            className="profile-pill"
                            onClick={() =>
                                navigate("/student/profile")
                            }
                        >
                            <div className="avatar-circle">
                                👨‍🎓
                            </div>

                            <div className="profile-info">
                                <p>{user?.firstName || "Student"}</p>

                            </div>
                        </div>

                        <button
                            className="logout-top"
                            onClick={logout}
                        >
                            Logout
                        </button>

                    </div>

                </div>
            </header>

            <main className="student-main">
                <div className="student-main-inner">
                    <Outlet />
                </div>
            </main>

            <Footer />

        </div>
    );
}