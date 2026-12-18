import React from "react";

const UniversityDashboard = () => {
    // Future Backend-Ready Mock Data
    const mockData = {
        stats: {
            totalApplications: 85,
            pendingReviews: 12,
            acceptedStudents: 42,
            rejectedApplications: 31
        },
        // Insightful Course Distribution Data (Under 50)
        courseDistribution: [
            { name: "B.Tech CS", count: 42, color: "#254E58", percentage: "84%" },
            { name: "MBA Finance", count: 28, color: "#88BDBC", percentage: "56%" },
            { name: "B.Sc Biotech", count: 15, color: "#E1E8ED", percentage: "30%" }
        ],
        // Exactly 2 Announcements
        announcements: [
            { id: 1, text: "Application Deadline Extended: International UG programs cycle extended to Sept 15." },
            { id: 2, text: "New Course Added: M.Tech AI & Data Science now live for registrations." }
        ]
    };

    return (
        <div style={{ padding: "24px", background: "#F8FAFB", minHeight: "100vh", fontFamily: "system-ui, sans-serif" }}>

            {/* HERO BANNER */}
            <div
                style={{
                    background: "linear-gradient(135deg, #88BDBC, #254E58)",
                    color: "white",
                    padding: "32px",
                    borderRadius: "16px",
                    boxShadow: "0 4px 12px rgba(37, 78, 88, 0.15)"
                }}
            >
                <span style={{ fontSize: "11px", letterSpacing: "1.5px", uppercase: "true", opacity: 0.8, fontWeight: "600" }}>
                    ADMISSION CYCLE 2024-25
                </span>
                <h2 style={{ margin: "8px 0 4px 0", fontSize: "24px" }}>Welcome Back, University Admin 👋</h2>
                <p style={{ margin: 0, opacity: 0.9, fontSize: "14px" }}>
                    Your Enrollment Target: 85% Achieved. Monitor your program data metrics cleanly below.
                </p>
            </div>

            {/* STATS GRID */}
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(4, 1fr)",
                    gap: "16px",
                    marginTop: "24px",
                }}
            >
                <Card title="Total Applications" value={mockData.stats.totalApplications} accentColor="#254E58" />
                <Card title="Pending Reviews" value={mockData.stats.pendingReviews} accentColor="#F59E0B" />
                <Card title="Accepted Students" value={mockData.stats.acceptedStudents} accentColor="#10B981" />
                <Card title="Rejected Applications" value={mockData.stats.rejectedApplications} accentColor="#EF4444" />
            </div>

            {/* LOWER CONTENT SECTION */}
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "2fr 1fr",
                    gap: "24px",
                    marginTop: "24px"
                }}
            >
                {/* INSIGHTFUL CHART SECTION */}
                <div
                    style={{
                        background: "#fff",
                        padding: "24px",
                        borderRadius: "16px",
                        boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                    }}
                >
                    <h3 style={{ margin: "0 0 4px 0", fontSize: "18px", color: "#111" }}>Course Distribution</h3>
                    <p style={{ margin: "0 0 20px 0", fontSize: "13px", color: "#666" }}>Live comparison of high-demand program seats</p>

                    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                        {mockData.courseDistribution.map((course, index) => (
                            <div key={index}>
                                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px", fontSize: "13px" }}>
                                    <span style={{ fontWeight: "600", color: "#333" }}>{course.name}</span>
                                    <span style={{ color: "#666", fontWeight: "500" }}>{course.count} Students</span>
                                </div>
                                {/* Progress Bar wrapper */}
                                <div style={{ background: "#F1F5F9", borderRadius: "8px", height: "12px", width: "100%", overflow: "hidden" }}>
                                    <div
                                        style={{
                                            background: course.color,
                                            width: course.percentage,
                                            height: "100%",
                                            borderRadius: "8px",
                                            transition: "width 0.5s ease-in-out"
                                        }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ANNOUNCEMENTS SECTION */}
                <div
                    style={{
                        background: "#fff",
                        padding: "24px",
                        borderRadius: "16px",
                        boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                        display: "flex",
                        flexDirection: "column"
                    }}
                >
                    <h3 style={{ margin: "0 0 16px 0", fontSize: "18px", color: "#111" }}>Announcements</h3>
                    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                        {mockData.announcements.map((announcement) => (
                            <div
                                key={announcement.id}
                                style={{
                                    paddingLeft: "12px",
                                    borderLeft: "4px solid #254E58",
                                }}
                            >
                                <p style={{ margin: 0, fontSize: "13px", color: "#333", lineHeight: "1.5" }}>
                                    {announcement.text}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

        </div>
    );
};

// Extracted reusable Stats Card
const Card = ({ title, value, accentColor }) => (
    <div
        style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "16px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
            borderTop: `4px solid ${accentColor}`,
            position: "relative"
        }}
    >
        <p style={{ margin: 0, color: "#666", fontSize: "13px", fontWeight: "500" }}>{title}</p>
        <h2 style={{ margin: "12px 0 0 0", fontSize: "28px", color: "#111", fontWeight: "700" }}>{value}</h2>
    </div>
);

export default UniversityDashboard;