import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import logo from "../assets/logo-provatsoft.png";

export default function UniversityAdminLayout() {
    const location = useLocation();
    const navigate = useNavigate();
    const [hoveredIdx, setHoveredIdx] = useState(null);

    const user =
        JSON.parse(localStorage.getItem("user")) || {};

    const handleLogout = () => {
        localStorage.clear();
        navigate("/login");
    };

    const isActive = (path) => {
        if (path === "/university-dashboard") {
            return location.pathname === path;
        }
        return location.pathname.includes(path);
    };

    const navItems = [
        {
            label: "Dashboard",
            path: "/university-dashboard",
        },
        {
            label: "Applications",
            path: "applications",
        },
        {
            label: "University Profile",
            path: "profile",
        },
        {
            label: "Courses",
            path: "courses",
        },
        {
            label: "Settings",
            path: "settings",
        },
    ];

    return (
        <div style={styles.wrapper}>
            {/* SIDEBAR */}
            <aside style={styles.sidebar}>
                <div style={styles.brand}>
                    <div style={styles.logoBox}>
                        <img
                            src={logo}
                            alt="logo"
                            style={styles.logo}
                        />
                    </div>

                    <span style={styles.brandName}>
                        Edu.ProvatSoft
                    </span>
                </div>

                <nav style={styles.nav}>
                    {navItems.map((item, idx) => {
                        const active = isActive(item.path);
                        const hover = hoveredIdx === idx;

                        return (
                            <Link
                                key={idx}
                                to={item.path}
                                onMouseEnter={() =>
                                    setHoveredIdx(idx)
                                }
                                onMouseLeave={() =>
                                    setHoveredIdx(null)
                                }
                                style={{
                                    ...styles.link,
                                    ...(active
                                        ? styles.activeLink
                                        : {}),
                                    ...(hover &&
                                        !active
                                        ? styles.hoverLink
                                        : {}),
                                }}
                            >
                                <span style={styles.text}>
                                    {item.label}
                                </span>

                                {active && (
                                    <div
                                        style={
                                            styles.activeBar
                                        }
                                    />
                                )}
                            </Link>
                        );
                    })}
                </nav>
            </aside>

            {/* MAIN */}
            <div style={styles.main}>
                <header style={styles.navbar}>
                    <div>
                        <span style={styles.badge}>
                            University Admin Panel
                        </span>
                    </div>

                    <div style={styles.right}>
                        <div style={styles.notif}>
                            🔔
                        </div>

                        <div style={styles.profile}>
                            <img
                                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100"
                                alt="admin"
                                style={styles.avatar}
                            />

                            <div>
                                <div style={styles.name}>
                                    {user?.name ||
                                        "University Admin"}
                                </div>

                                <div
                                    style={styles.email}
                                >
                                    {user?.universityName ||
                                        "Sharda University"}
                                </div>
                            </div>
                        </div>

                        <button
                            style={styles.logout}
                            onClick={
                                handleLogout
                            }
                        >
                            Logout
                        </button>
                    </div>
                </header>

                <main style={styles.content}>
                    <Outlet />
                </main>

                <footer style={styles.footer}>
                    © 2026 Edu.ProvatSoft.
                    All rights reserved.
                </footer>
            </div>
        </div>
    );
}

const styles = {
    wrapper: {
        display: "flex",
        height: "100vh",
        fontFamily: "Inter, sans-serif",
        background: "#f7f9f9",
    },

    sidebar: {
        width: "260px",
        background: "#112D32",
        color: "#fff",
        display: "flex",
        flexDirection: "column",
    },

    brand: {
        display: "flex",
        alignItems: "center",
        gap: "10px",
        padding: "20px",
        borderBottom:
            "1px solid rgba(255,255,255,0.05)",
    },

    logoBox: {
        width: "36px",
        height: "36px",
        borderRadius: "8px",
        overflow: "hidden",
        background: "#88BDBC",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
    },

    logo: {
        width: "100%",
        height: "100%",
        objectFit: "cover",
    },

    brandName: {
        fontWeight: "700",
        color: "#fff",
        fontSize: "16px",
    },

    nav: {
        display: "flex",
        flexDirection: "column",
        padding: "15px",
        gap: "6px",
    },

    link: {
        padding: "12px",
        borderRadius: "10px",
        textDecoration: "none",
        color: "rgba(255,255,255,0.75)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        transition: "0.25s ease",
        fontWeight: "600",
    },

    hoverLink: {
        background:
            "rgba(136,189,188,0.15)",
        color: "#fff",
        transform: "translateX(3px)",
    },

    activeLink: {
        background: "#254E58",
        color: "#fff",
    },

    activeBar: {
        position: "absolute",
        left: 0,
        top: "20%",
        height: "60%",
        width: "4px",
        background: "#88BDBC",
        borderRadius: "0 4px 4px 0",
    },

    text: {
        fontSize: "14px",
    },

    main: {
        flex: 1,
        display: "flex",
        flexDirection: "column",
    },

    navbar: {
        height: "70px",
        background: "#fff",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 25px",
        borderBottom: "1px solid #eee",
    },

    badge: {
        background:
            "rgba(136,189,188,0.2)",
        padding: "6px 12px",
        borderRadius: "20px",
        fontSize: "13px",
        color: "#254E58",
        fontWeight: "600",
    },

    right: {
        display: "flex",
        alignItems: "center",
        gap: "18px",
    },

    notif: {
        fontSize: "18px",
        cursor: "pointer",
    },

    profile: {
        display: "flex",
        alignItems: "center",
        gap: "10px",
    },

    avatar: {
        width: "35px",
        height: "35px",
        borderRadius: "50%",
    },

    name: {
        fontSize: "13px",
        fontWeight: "600",
    },

    email: {
        fontSize: "11px",
        color: "#4F4A41",
    },

    logout: {
        padding: "6px 12px",
        border: "1px solid #de3e3e",
        background: "transparent",
        color: "#de3e3e",
        borderRadius: "6px",
        cursor: "pointer",
    },

    content: {
        flex: 1,
        padding: "20px",
        overflowY: "auto",
    },

    footer: {
        height: "40px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "12px",
        color: "#4F4A41",
        background: "#fff",
        borderTop: "1px solid #eee",
    },
};