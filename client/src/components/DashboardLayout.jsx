import { useNavigate } from "react-router-dom";

export default function DashboardLayout({ title, sidebar, children }) {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        localStorage.removeItem("user");
        navigate("/login");
    };

    return (
        <div style={{ display: "flex", minHeight: "100vh", background: "#020617" }}>
            {/* SIDEBAR */}
            <div style={{
                width: "260px",
                background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
                padding: "30px 20px",
                color: "white",
                borderRight: "1px solid rgba(34, 211, 238, 0.2)",
                boxShadow: "2px 0 15px rgba(0,0,0,0.3)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                height: "100vh",
                position: "sticky",
                top: 0,
            }}>
                <div>
                    <h3 style={{
                        fontSize: "1.2rem",
                        marginBottom: "30px",
                        background: "linear-gradient(90deg, #cbd5e1, #22d3ee)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        fontWeight: "800",
                    }}>
                        {title}
                    </h3>
                    <nav style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "12px",
                    }}>
                        {sidebar}
                    </nav>
                </div>
                <button
                    onClick={handleLogout}
                    style={{
                        padding: "12px 16px",
                        borderRadius: "10px",
                        border: "none",
                        background: "rgba(220, 38, 38, 0.14)",
                        color: "#fca5a5",
                        fontWeight: "600",
                        cursor: "pointer",
                        transition: "all 0.2s",
                    }}
                    onMouseEnter={(e) => e.target.style.background = "#dc2626"}
                    onMouseLeave={(e) => e.target.style.background = "rgba(220, 38, 38, 0.14)"}
                >
                    🚪 Logout
                </button>
            </div>

            {/* MAIN CONTENT */}
            <div style={{
                flex: 1,
                padding: "40px",
                color: "white",
                overflow: "auto",
            }}>
                {children}
            </div>
        </div>
    );
}