import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import loginBg from "../assets/loginbg.jpg";
import logo from "../assets/logo-provatsoft.png";
export default function Login() {
    const navigate = useNavigate();
    const [role, setRole] = useState("student");

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleLogin = async (e) => {
        e.preventDefault();

        if (!formData.email || !formData.password) {
            alert("Please fill all fields");
            return;
        }

        try {
            const res = await axios.post(
                "http://localhost:5000/api/auth/login",
                { ...formData, role }
            );

            const { token, user } = res.data;

            // store data (KEEP EXACTLY SAME — SAFE)
            localStorage.setItem("token", token);
            localStorage.setItem("role", user.role);
            localStorage.setItem("user", JSON.stringify(user));

            // ✅ ROLE CHECK (NEW ADDITION)
            if (user.role !== role) {
                alert(`Access denied: This account is not a ${role.replace("_", " ")}`);
                return;
            }

            // 🚀 REDIRECT LOGIC (UNCHANGED BUT CLEAN)
            if (user.role === "student") {
                navigate("/student/home");
            }
            else if (user.role === "university") {
                navigate("/university-dashboard");
            }
            else if (user.role === "superadmin") {
                navigate("/super-admin-dashboard");
            }
            else {
                navigate("/");
            }

        } catch (err) {
            alert(err.response?.data?.message || "Login failed");
        }
    };

    return (
        <div
            style={{
                ...styles.container,
                backgroundImage: `url(${loginBg})`,
            }}
        >
            <div style={styles.overlay}></div>
            <div style={styles.navbar}>
                <div style={styles.logoSection}>
                    <img src={logo} alt="Logo" style={styles.logo} />
                    <span style={styles.logoText}>Edu.ProvatSoft</span>
                </div>
            </div>

            <button
                type="button"
                style={styles.homeButton}
                onClick={() => navigate("/")}
            >
                ← Back to Home
            </button>

            <div style={styles.box}>

                <div style={styles.brandSection}>
                    <h2 style={styles.brandTitle}>Welcome Back</h2>

                    <p style={styles.brandSubtitle}>
                        Sign in to continue
                    </p>
                </div>

                <div style={styles.tabContainer}>
                    {["student", "university", "superadmin"].map((r) => (
                        <button
                            key={r}
                            type="button"
                            onClick={() => setRole(r)}
                            style={{
                                ...styles.tab,
                                ...(role === r ? styles.activeTab : {}),
                            }}
                        >
                            {r === "student"
                                ? "Student"
                                : r === "university"
                                    ? "Uni Admin"
                                    : "Super Admin"}
                        </button>
                    ))}
                </div>

                <form onSubmit={handleLogin} style={styles.form}>

                    <label style={styles.label}>
                        Email Address
                    </label>

                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        style={styles.input}
                    />

                    <div style={styles.passwordRow}>
                        <label style={styles.label}>
                            Password
                        </label>

                        <span
                            style={styles.forgot}
                            onClick={() => navigate("/forgot-password")}
                        >
                            Forgot Password?
                        </span>
                    </div>

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        style={styles.input}
                    />

                    <button
                        type="submit"
                        style={styles.button}
                    >
                        Login as{" "}
                        {role === "student"
                            ? "Student"
                            : role === "university"
                                ? "University Admin"
                                : "Super Admin"}
                    </button>

                </form>

                {role === "student" && (
                    <p style={styles.bottomText}>
                        New User?{" "}
                        <span
                            style={styles.link}
                            onClick={() => navigate("/register")}
                        >
                            Register here
                        </span>
                    </p>
                )}

            </div>
            <div style={styles.footer}>
                © 2025 Edu.ProvatSoft. All Rights Reserved.
            </div>

        </div>

    );
}

const styles = {

    container: {
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        position: "relative",
        padding: "90px 20px 60px",
    },

    overlay: {
        position: "absolute",
        inset: 0,
        background: "rgba(255,255,255,0.60)",
        backdropFilter: "blur(2px)",
    },

    homeButton: {
        position: "absolute",
        top: "90px",
        left: "30px",
        zIndex: 9999,

        background: "rgba(255,255,255,0.95)",
        backdropFilter: "blur(10px)",

        border: "1px solid rgba(37,78,88,0.15)",
        borderRadius: "12px",

        padding: "10px 18px",

        color: "#254E58",
        fontWeight: "600",
        fontSize: "14px",

        cursor: "pointer",

        boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
    },

    box: {
        width: "420px",
        background: "rgba(255,255,255,0.95)",
        backdropFilter: "blur(12px)",
        padding: "40px",
        borderRadius: "24px",
        boxShadow: "0 20px 60px rgba(17,45,50,0.15)",
        position: "relative",
        zIndex: 2,
    },

    brandSection: {
        textAlign: "center",
        marginBottom: "24px",
    },

    brandTitle: {
        margin: 0,
        fontSize: "32px",
        fontWeight: "800",
        color: "#112D32",
    },

    brandSubtitle: {
        marginTop: "8px",
        color: "#64748B",
        fontSize: "14px",
    },

    tabContainer: {
        display: "flex",
        background: "#EEF2F6",
        padding: "4px",
        borderRadius: "12px",
        marginBottom: "24px",
        gap: "4px",
    },

    tab: {
        flex: 1,
        border: "none",
        background: "transparent",
        padding: "12px",
        borderRadius: "10px",
        cursor: "pointer",
        color: "#64748B",
        fontWeight: "600",
        fontSize: "13px",
    },

    activeTab: {
        background: "#254E58",
        color: "#ffffff",
        boxShadow: "0 4px 12px rgba(37,78,88,0.25)",
    },

    form: {
        display: "flex",
        flexDirection: "column",
    },

    label: {
        fontSize: "13px",
        fontWeight: "600",
        color: "#334155",
        marginBottom: "8px",
    },

    input: {
        width: "100%",
        padding: "14px",
        borderRadius: "10px",
        border: "1px solid #DDE3EA",
        background: "#ffffff",
        outline: "none",
        fontSize: "14px",
        marginBottom: "16px",
        boxSizing: "border-box",
    },

    passwordRow: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
    },

    forgot: {
        fontSize: "13px",
        color: "#254E58",
        cursor: "pointer",
        fontWeight: "600",
    },

    button: {
        marginTop: "8px",
        width: "100%",
        padding: "14px",
        border: "none",
        borderRadius: "12px",
        background: "#254E58",
        color: "#ffffff",
        fontWeight: "700",
        fontSize: "15px",
        cursor: "pointer",
        boxShadow: "0 8px 20px rgba(37,78,88,0.25)",
    },

    bottomText: {
        textAlign: "center",
        marginTop: "20px",
        fontSize: "14px",
        color: "#64748B",
    },

    link: {
        color: "#254E58",
        fontWeight: "700",
        cursor: "pointer",
    },
    navbar: {
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "70px",
        background: "#083e39",
        display: "flex",
        alignItems: "center",
        padding: "0 35px",
        zIndex: 10,
        boxSizing: "border-box",
    },

    logoSection: {
        display: "flex",
        alignItems: "center",
        gap: "12px",
    },

    logo: {
        width: "42px",
        height: "42px",
    },

    logoText: {
        color: "#fff",
        fontSize: "24px",
        fontWeight: "700",
    },

    footer: {
        position: "absolute",
        bottom: 0,
        width: "100%",
        height: "50px",
        background: "#b7b7b7",
        color: "#fff",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 10,
        fontSize: "13px",
    },
};