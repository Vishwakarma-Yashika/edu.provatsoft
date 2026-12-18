import { Link } from "react-router-dom";
import "../styles/footer.css";

function Footer() {
    return (
        <footer className="footer">

            <div className="footer-top">

                {/* BRAND */}
                <div className="footer-brand">
                    <h2>Edu.ProvatSoft</h2>

                    <p>
                        Edu.ProvatSoft helps students discover universities,
                        explore courses, and build their academic future with
                        expert guidance and counseling support.
                    </p>
                </div>

                {/* QUICK LINKS */}
                <div className="footer-links">
                    <h3>Quick Links</h3>

                    <Link to="/">Home</Link>
                    <Link to="/courses">Courses</Link>
                    <Link to="/explore-universities">Universities</Link>
                    <Link to="/login">Login</Link>
                    <Link to="/register">Register</Link>
                </div>

                {/* CONTACT */}
                <div className="footer-links">
                    <h3>Contact Us</h3>

                    <p>📞 +8801344250361</p>
                    <p>📞 +91 8910001280</p>
                    <p>✉️ edu.provatsoft@gmail.com</p>

                    <p>
                        📍 Roy Bhavan, 916/2, Bowbazar, Noapara-7460,
                        Abhaynagar, Jessore, Khulna, Bangladesh
                    </p>
                </div>

                {/* EXTRA INFO */}
                <div className="footer-links">
                    <h3>About</h3>

                    <p>Gown Detail: CLASS OF 2025</p>
                    <p>Student Admission Support Platform</p>
                </div>

            </div>

            <div className="footer-bottom">
                <p>© 2026 Edu.ProvatSoft. All rights reserved.</p>
            </div>

        </footer>
    );
}

export default Footer;