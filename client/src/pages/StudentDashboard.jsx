import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    MdDescription,
    MdHourglassTop,
    MdWorkspacePremium,
    MdPerson,
    MdSchool,
    MdMenuBook,
    MdTrendingUp,
} from "react-icons/md";

import "../styles/studentDashboard.css";

export default function StudentDashboard() {
    const navigate = useNavigate();

    const [applications, setApplications] = useState([]);

    useEffect(() => {

        const data = [
            {
                id: 1,
                university: "Sharda University",
                status: "Selected",
            },
            {
                id: 2,
                university: "Chandigarh University",
                status: "Pending",
            },
            {
                id: 3,
                university: "Noida International University",
                status: "In Progress",
            },
            {
                id: 4,
                university: "Brainware University",
                status: "Selected",
            },
            {
                id: 5,
                university: "Parul University",
                status: "Pending",
            },
        ];
        setApplications(data);
    }, []);

    const total = applications.length;

    const selected = applications.filter(
        (a) => a.status === "Selected"
    ).length;

    const inProgress = applications.filter(
        (a) => a.status === "In Progress"
    ).length;

    const user = JSON.parse(localStorage.getItem("user") || "{}");

    const profileKeys = [
        "firstName",
        "lastName",
        "email",
        "phone",
        "education",
        "passport",
    ];

    const filled = profileKeys.reduce(
        (sum, key) => sum + (user?.[key] ? 1 : 0),
        0
    );

    const profileCompletion = Math.round(
        (filled / profileKeys.length) * 100
    );

    return (
        <div className="dashboard-container">

            {/* STATS */}
            <section className="stats-grid">

                <div className="stat-card">
                    <MdDescription className="stat-icon" />
                    <div>
                        <h4>Applications</h4>
                        <h2>{total}</h2>
                    </div>
                </div>

                <div className="stat-card">
                    <MdHourglassTop className="stat-icon" />
                    <div>
                        <h4>In Review</h4>
                        <h2>{inProgress}</h2>
                    </div>
                </div>

                <div className="stat-card">
                    <MdWorkspacePremium className="stat-icon" />
                    <div>
                        <h4>Offers</h4>
                        <h2>{selected}</h2>
                    </div>
                </div>

                <div className="stat-card">
                    <MdPerson className="stat-icon" />
                    <div>
                        <h4>Profile</h4>
                        <h2>{profileCompletion}%</h2>
                    </div>
                </div>

                <div className="stat-card">
                    <MdSchool className="stat-icon" />
                    <div>
                        <h4>Scholarships</h4>
                        <h2>Soon</h2>
                    </div>
                </div>

            </section>

            {/* ADMISSION PROGRESS */}

            <section className="progress-section">

                <div className="section-header">
                    <h2>Admission Progress</h2>
                </div>

                <div className="progress-steps">

                    <div className="step completed">
                        <span>✓</span>
                        <p>Profile</p>
                    </div>

                    <div className="line completed"></div>

                    <div className="step completed">
                        <span>✓</span>
                        <p>Documents</p>
                    </div>

                    <div className="line completed"></div>

                    <div className="step active">
                        <span>⏳</span>
                        <p>Review</p>
                    </div>

                    <div className="line"></div>

                    <div className="step">
                        <span>○</span>
                        <p>Offer</p>
                    </div>

                    <div className="line"></div>

                    <div className="step">
                        <span>○</span>
                        <p>Admission</p>
                    </div>

                </div>

            </section>

            {/* MAIN GRID */}

            <section className="dashboard-grid">

                {/* LEFT */}

                <div className="dashboard-left">

                    <div className="panel">

                        <h3>Recent Activity</h3>

                        <div className="activity-list">

                            {applications.slice(0, 5).map((app) => (

                                <div
                                    className="activity-item"
                                    key={app.id}
                                >
                                    <div className="activity-icon">
                                        <MdTrendingUp />
                                    </div>

                                    <div>
                                        <h4>{app.university}</h4>
                                        <p>Status: {app.status}</p>
                                    </div>
                                </div>

                            ))}

                        </div>

                    </div>

                    <div className="action-grid">

                        <div
                            className="action-card"
                            onClick={() =>
                                navigate("/explore-universities")
                            }
                        >
                            <MdSchool className="action-icon" />

                            <h3>Explore Universities</h3>

                            <p>
                                Browse global universities and
                                compare options.
                            </p>
                        </div>

                        <div
                            className="action-card"
                            onClick={() =>
                                navigate("/courses")
                            }
                        >
                            <MdMenuBook className="action-icon" />

                            <h3>Explore Courses</h3>

                            <p>
                                Discover courses that match your
                                career goals.
                            </p>
                        </div>

                    </div>

                </div>

                {/* RIGHT */}

                <div className="dashboard-right">

                    <div className="panel">

                        <h3>Profile Completion</h3>

                        <div className="progress-bar">

                            <div
                                className="progress-fill"
                                style={{
                                    width: `${profileCompletion}%`,
                                }}
                            />

                        </div>

                        <p>{profileCompletion}% Complete</p>

                        <button
                            className="primary-btn"
                            onClick={() =>
                                navigate("/student/profile")
                            }
                        >
                            Complete Profile
                        </button>

                    </div>

                    <div className="panel">

                        <h3>Consultation</h3>

                        <p>
                            No upcoming consultations.
                        </p>

                        <button
                            className="primary-btn"
                            onClick={() =>
                                navigate("/student/consultation")
                            }
                        >
                            Book Consultation
                        </button>

                    </div>

                    <div className="panel scholarship-panel">

                        <h3>Scholarship Portal</h3>

                        <span className="coming-soon">
                            Coming Soon
                        </span>

                    </div>

                </div>

            </section>

        </div>
    );
}