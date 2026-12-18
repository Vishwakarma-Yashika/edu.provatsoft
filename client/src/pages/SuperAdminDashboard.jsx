import { useState } from "react";

export default function SuperAdminDashboard() {
    // --- BACKEND-READY MOCK DATA ---
    const statsData = [
        {
            title: "Total Students",
            value: "12,842",
            change: "↑ 8% vs last month",
            icon: "👥",
            iconColor: "#254E58"
        },
        {
            title: "Universities",
            value: "154",
            change: "+ 3 new this week",
            icon: "🎓",
            iconColor: "#254E58"
        },
        {
            title: "Pending Apps",
            value: "482",
            change: "⚠️ Requires attention",
            icon: "📂",
            iconColor: "#de3e3e",
            isAlert: true
        },
        {
            title: "Approved Apps",
            value: "3,201",
            change: "📈 +12% conversion",
            icon: "✅",
            iconColor: "#88BDBC"
        },
        {
            title: "Active Leads",
            value: "924",
            change: "⚡ Live tracking",
            icon: "⚡",
            iconColor: "#88BDBC"
        }
    ];

    const activities = [
        {
            id: 1,
            type: "student",
            icon: "👤",
            title: "New student registered",
            desc: "Julian Manning from UK",
            time: "2 minutes ago"
        },
        {
            id: 2,
            type: "university",
            icon: "🏢",
            title: "University added",
            desc: "ETH Zurich joined platform",
            time: "1 hour ago"
        },
        {
            id: 3,
            type: "application",
            icon: "📝",
            title: "Application submitted",
            desc: "MSc Computer Science - Oxford",
            time: "3 hours ago"
        },
        {
            id: 4,
            type: "error",
            icon: "⚠️",
            title: "Verification Failed",
            desc: "Missing document for App #4291",
            time: "5 hours ago",
            isWarning: true
        },
        {
            id: 5,
            type: "settings",
            icon: "⚙️",
            title: "Settings Updated",
            desc: "Global admission deadline extended",
            time: "Yesterday"
        }
    ];

    const [trendView, setTrendView] = useState("monthly"); // State ready for chart filtering

    // --- EMBEDDED INLINE STYLES ---
    const styles = {
        container: {
            padding: "24px",
            background: "#f7f9f9",
            minHeight: "100%",
            fontFamily: "'Inter', sans-serif",
            color: "#112D32"
        },
        headerSection: {
            marginBottom: "30px"
        },
        title: {
            fontSize: "28px",
            fontWeight: "700",
            color: "#112D32",
            margin: "0 0 4px 0",
            display: "flex",
            alignItems: "center",
            gap: "8px"
        },
        subtitle: {
            fontSize: "14px",
            color: "#4F4A41",
            margin: 0
        },
        statsGrid: {
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "16px",
            marginBottom: "32px"
        },
        statCard: {
            background: "#ffffff",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
            border: "1px solid #eef2f2",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            position: "relative",
            overflow: "hidden"
        },
        statHeader: {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "12px"
        },
        statTitle: {
            fontSize: "13px",
            color: "#4F4A41",
            fontWeight: "500"
        },
        statIconBox: {
            width: "28px",
            height: "28px",
            borderRadius: "6px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "14px"
        },
        statValue: {
            fontSize: "26px",
            fontWeight: "700",
            color: "#112D32",
            marginBottom: "6px"
        },
        statSub: {
            fontSize: "11px",
            fontWeight: "500"
        },
        dashboardBody: {
            display: "grid",
            gridTemplateColumns: "2fr 1fr",
            gap: "24px",
            alignItems: "start"
        },
        // Main panel for Chart Trend
        chartPanel: {
            background: "#ffffff",
            borderRadius: "16px",
            padding: "24px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
            border: "1px solid #eef2f2"
        },
        panelHeader: {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "24px"
        },
        panelTitle: {
            fontSize: "18px",
            fontWeight: "700",
            color: "#112D32",
            margin: "0 0 4px 0"
        },
        panelSubtitle: {
            fontSize: "13px",
            color: "#4F4A41",
            margin: 0
        },
        toggleGroup: {
            display: "flex",
            background: "#eef2f2",
            padding: "3px",
            borderRadius: "8px"
        },
        toggleBtn: (isActive) => ({
            padding: "6px 12px",
            fontSize: "12px",
            fontWeight: "600",
            borderRadius: "6px",
            border: "none",
            cursor: "pointer",
            background: isActive ? "#ffffff" : "transparent",
            color: isActive ? "#112D32" : "#4F4A41",
            boxShadow: isActive ? "0 1px 2px rgba(0,0,0,0.05)" : "none",
            transition: "all 0.2s ease"
        }),
        // Svg graphic mockup styling
        chartWrapper: {
            position: "relative",
            width: "100%",
            height: "320px",
            marginTop: "16px"
        },
        // Right sidepanel for Recent Activities
        activityPanel: {
            background: "#ffffff",
            borderRadius: "16px",
            padding: "24px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
            border: "1px solid #eef2f2"
        },
        activityList: {
            display: "flex",
            flexDirection: "column",
            gap: "20px"
        },
        activityItem: {
            display: "flex",
            gap: "14px",
            alignItems: "flex-start"
        },
        activityIconContainer: (isWarning) => ({
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            background: isWarning ? "#fdf2f2" : "#f0f5f5",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "16px",
            flexShrink: 0
        }),
        activityContent: {
            flexGrow: 1
        },
        activityText: {
            fontSize: "13px",
            fontWeight: "600",
            color: "#112D32",
            margin: "0 0 2px 0"
        },
        activityMeta: {
            fontSize: "12px",
            color: "#4F4A41",
            margin: 0
        },
        activityTime: {
            fontSize: "11px",
            color: "#a0a5a5",
            marginTop: "4px"
        },
        viewAllBtn: {
            width: "100%",
            background: "transparent",
            border: "none",
            borderTop: "1px solid #eef2f2",
            paddingTop: "16px",
            marginTop: "16px",
            color: "#254E58",
            fontSize: "13px",
            fontWeight: "600",
            cursor: "pointer",
            textAlign: "center",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "4px"
        }
    };

    return (
        <div style={styles.container}>
            {/* WELCOME HEADER */}
            <div style={styles.headerSection}>
                <h1 style={styles.title}>Welcome back, Admin 👋</h1>
                <p style={styles.subtitle}>Here's what's happening in your system today</p>
            </div>

            {/* KPI STATS ROW */}
            <div style={styles.statsGrid}>
                {statsData.map((stat, idx) => (
                    <div
                        key={idx}
                        style={{
                            ...styles.statCard,
                            borderLeft: stat.isAlert ? "4px solid #de3e3e" : idx === 4 ? "1.5px solid #88BDBC" : "1px solid #eef2f2"
                        }}
                    >
                        <div style={styles.statHeader}>
                            <span style={styles.statTitle}>{stat.title}</span>
                            <div style={{ ...styles.statIconBox, background: `${stat.iconColor}12` }}>
                                {stat.icon}
                            </div>
                        </div>
                        <div>
                            <div style={styles.statValue}>{stat.value}</div>
                            <div style={{
                                ...styles.statSub,
                                color: stat.isAlert ? "#de3e3e" : stat.title.includes("Approved") || stat.title.includes("Total") ? "#254E58" : "#4F4A41"
                            }}>
                                {stat.change}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* MAIN ANALYTICS AND ACTIVITY CONTENTS */}
            <div style={styles.dashboardBody}>

                {/* TRACKING CHART SECTION */}
                <div style={styles.chartPanel}>
                    <div style={styles.panelHeader}>
                        <div>
                            <h2 style={styles.panelTitle}>Applications Trend</h2>
                            <p style={styles.panelSubtitle}>Monthly submission volume tracking</p>
                        </div>
                        <div style={styles.toggleGroup}>
                            <button
                                style={styles.toggleBtn(trendView === "monthly")}
                                onClick={() => setTrendView("monthly")}
                            >
                                Monthly
                            </button>
                            <button
                                style={styles.toggleBtn(trendView === "weekly")}
                                onClick={() => setTrendView("weekly")}
                            >
                                Weekly
                            </button>
                        </div>
                    </div>

                    {/* Vector Bar + Path Trend Diagram Rendering */}
                    <div style={styles.chartWrapper}>
                        <svg viewBox="0 0 600 300" width="100%" height="100%" preserveAspectRatio="none">
                            {/* Grid Guidelines */}
                            <line x1="0" y1="260" x2="600" y2="260" stroke="#eef2f2" strokeWidth="1" />

                            {/* Volume Bars */}
                            <rect x="25" y="150" width="24" height="110" rx="4" fill="#88BDBC" fillOpacity="0.15" />
                            <rect x="115" y="180" width="24" height="80" rx="4" fill="#88BDBC" fillOpacity="0.15" />
                            <rect x="205" y="160" width="24" height="100" rx="4" fill="#88BDBC" fillOpacity="0.15" />
                            <rect x="295" y="80" width="24" height="180" rx="4" fill="#88BDBC" fillOpacity="0.4" />
                            <rect x="385" y="110" width="24" height="150" rx="4" fill="#88BDBC" fillOpacity="0.15" />
                            <rect x="475" y="100" width="24" height="160" rx="4" fill="#88BDBC" fillOpacity="0.4" />
                            <rect x="565" y="90" width="24" height="170" rx="4" fill="#88BDBC" fillOpacity="0.4" />

                            {/* Continuous Trend Progression Spline */}
                            <path
                                d="M 37 220 C 100 150, 120 250, 217 210 C 290 120, 310 130, 380 155 C 440 180, 500 170, 577 160"
                                fill="none"
                                stroke="#254E58"
                                strokeWidth="3"
                            />

                            {/* Visual Data Snap Node Checkpoints */}
                            <circle cx="127" cy="216" r="4" fill="#254E58" />
                            <circle cx="431" cy="173" r="4" fill="#254E58" />

                            {/* Horizontal Axis Label Fields */}
                            <text x="37" y="285" fill="#a0a5a5" fontSize="11" textAnchor="middle">Jan</text>
                            <text x="127" y="285" fill="#a0a5a5" fontSize="11" textAnchor="middle">Feb</text>
                            <text x="217" y="285" fill="#a0a5a5" fontSize="11" textAnchor="middle">Mar</text>
                            <text x="307" y="285" fill="#a0a5a5" fontSize="11" textAnchor="middle">Apr</text>
                            <text x="397" y="285" fill="#a0a5a5" fontSize="11" textAnchor="middle">May</text>
                            <text x="487" y="285" fill="#a0a5a5" fontSize="11" textAnchor="middle">Jun</text>
                            <text x="577" y="285" fill="#a0a5a5" fontSize="11" textAnchor="middle">Jul</text>
                        </svg>
                    </div>
                </div>

                {/* RECENT ACTIVITY AUDIT STREAM */}
                <div style={styles.activityPanel}>
                    <h3 style={{ ...styles.panelTitle, marginBottom: "20px" }}>Recent Activity</h3>

                    <div style={styles.activityList}>
                        {activities.map((act) => (
                            <div key={act.id} style={styles.activityItem}>
                                <div style={styles.activityIconContainer(act.isWarning)}>
                                    <span style={{ color: act.isWarning ? "#de3e3e" : "#254E58" }}>
                                        {act.icon}
                                    </span>
                                </div>
                                <div style={styles.activityContent}>
                                    <h4 style={styles.activityText}>{act.title}</h4>
                                    <p style={styles.activityMeta}>{act.desc}</p>
                                    <div style={styles.activityTime}>{act.time}</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button style={styles.viewAllBtn}>
                        View All Activity →
                    </button>
                </div>

            </div>
        </div>
    );
}