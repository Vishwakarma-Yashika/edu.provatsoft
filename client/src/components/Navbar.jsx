import { useNavigate, Link } from "react-router-dom";
import "../styles/navbar.css";
import logo from "../assets/logo-provatsoft.png";

function Navbar() {
    const navigate = useNavigate();

    return (
        <nav className="navbar">

            {/* LOGO */}
            <div className="logo" onClick={() => navigate("/")}>
                <img src={logo} className="logo-img" alt="logo" />
                <span className="logo-text">
                    Edu.<span>ProvatSoft</span>
                </span>
            </div>

            {/* CENTER NAV */}
            <div className="nav-center">

                <Link to="/" className="nav-link">Home</Link>

                <Link to="/about" className="nav-link">About</Link>

                <span
                    className="nav-link"
                    onClick={() => {
                        const user = JSON.parse(localStorage.getItem("user"));

                        if (!user) {
                            navigate("/login");
                            return;
                        }

                        navigate("/student/courses");
                    }}
                >
                    Explore Courses
                </span>

                <span
                    className="nav-link"
                    onClick={() => {
                        const user = JSON.parse(localStorage.getItem("user"));

                        if (!user) {
                            navigate("/login");
                            return;
                        }

                        navigate("/student/explore");
                    }}
                >
                    Explore Universities
                </span>

                <Link to="/contact" className="nav-link">Contact</Link>

            </div>

            {/* RIGHT */}
            <div className="nav-right">
                <button
                    className="login-btn"
                    onClick={() => navigate("/login")}
                >
                    Login
                </button>
            </div>

        </nav >
    );
}

export default Navbar;