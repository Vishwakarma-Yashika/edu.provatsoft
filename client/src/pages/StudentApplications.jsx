import { useEffect, useState } from "react";
import api from "../api/axios";
import "../styles/studentApplications.css";

const StudentApplications = () => {
    // Array with the specific universities you requested and matching mock data
    const [applications, setApplications] = useState([
        {
            id: "UG-2026-001",
            university: "Sharda University",
            program: "B.Tech in Computer Science and Engineering",
            status: "Accepted",
            progress: 100,
            steps: ["APPLIED", "REVIEW", "DECISION", "COMPLETED"]
        },
        {
            id: "UG-2026-042",
            university: "Chandigarh University",
            program: "B.Tech in Artificial Intelligence",
            status: "Review",
            progress: 40,
            steps: ["APPLIED", "REVIEW", "DECISION", "COMPLETED"]
        },
        {
            id: "UG-2026-109",
            university: "Noida International University",
            program: "B.Tech in Information Technology",
            status: "Pending",
            progress: 20,
            steps: ["APPLIED", "REVIEW", "DECISION", "COMPLETED"]
        },
        {
            id: "UG-2026-005",
            university: "Brainware University",
            program: "B.Tech in Data Science",
            status: "Rejected",
            progress: 100,
            steps: ["APPLIED", "REVIEW", "REJECTED", "CLOSED"]
        }
    ]);

    const [searchTerm, setSearchTerm] = useState("");

    // Optional: Keep this if you want to pull data from your backend API later
    useEffect(() => {
        /*
        const fetchApplications = async () => {
            try {
                const response = await api.get("/student/applications");
                setApplications(response.data);
            } catch (error) {
                console.error("Error fetching applications:", error);
            }
        };
        fetchApplications();
        */
    }, []);

    const filteredApplications = applications.filter((app) =>
        app.university.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.program.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Helper to get appropriate icon/logo initial based on university
    const getUniversityIcon = (name) => {
        if (name.includes("Sharda")) return "🏛️";
        if (name.includes("Chandigarh")) return "🎓";
        if (name.includes("Noida")) return "🧮";
        return "🔬";
    };

    return (
        <div className="app-portal-container">
            {/* Header Section */}
            <header className="portal-header">
                <div className="header-text">
                    <h1>My Applications</h1>
                    <p>Track your university applications and status updates with our real-time academic coordination portal.</p>
                </div>
                <div className="header-actions">
                    <div className="search-bar-container">
                        <span className="search-icon">🔍</span>
                        <input
                            type="text"
                            placeholder="Search applications..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button className="new-app-btn">
                        <span className="btn-icon">+</span> New Application
                    </button>
                </div>
            </header>

            {/* Applications List */}
            <div className="applications-list">
                {filteredApplications.map((app) => {
                    const statusClass = app.status.toLowerCase();
                    return (
                        <div key={app.id} className="application-card">
                            {/* Left Side Info */}
                            <div className="card-left">
                                <div className={`uni-icon-box ${statusClass}-icon`}>
                                    {getUniversityIcon(app.university)}
                                </div>
                                <div className="uni-details">
                                    <div className="uni-name-row">
                                        <h3>{app.university}</h3>
                                        <span className={`status-badge ${statusClass}`}>
                                            {app.status}
                                        </span>
                                    </div>
                                    <p className="program-meta">
                                        {app.program} • <span className="app-id">#{app.id}</span>
                                    </p>
                                </div>
                            </div>

                            {/* Right Side Progress & Actions */}
                            <div className="card-right">
                                <div className="timeline-tracker">
                                    <div className="timeline-labels">
                                        {app.steps.map((step, idx) => (
                                            <span
                                                key={idx}
                                                className={`step-label ${statusClass} ${app.progress >= (idx + 1) * 25 ? 'active' : ''}`}
                                            >
                                                {step}
                                            </span>
                                        ))}
                                    </div>
                                    <div className="progress-bar-bg">
                                        <div
                                            className={`progress-bar-fill ${statusClass}`}
                                            style={{ width: `${app.progress}%` }}
                                        ></div>
                                    </div>
                                </div>

                                {app.status === "Rejected" ? (
                                    <button className="action-btn feedback-btn">View Feedback</button>
                                ) : (
                                    <button className="action-btn timeline-btn">View Timeline</button>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Footer Pagination */}
            <footer className="portal-footer">
                <span className="entry-counter">
                    Showing {filteredApplications.length} of {applications.length} active applications
                </span>
                <div className="pagination">
                    <button className="pag-arrow" disabled>&lt;</button>
                    <button className="pag-number active">1</button>
                    <button className="pag-number">2</button>
                    <button className="pag-number">3</button>
                    <button className="pag-arrow">&gt;</button>
                </div>
            </footer>
        </div>
    );
};

export default StudentApplications;