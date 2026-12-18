import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/universitydetails.css";

export default function UniversityDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [university, setUniversity] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Syllabus Modal State Management
    const [modalOpen, setModalOpen] = useState(false);
    const [activeSyllabusCourse, setActiveSyllabusCourse] = useState("");

    useEffect(() => {
        const fetchUniversity = async () => {
            setLoading(true);
            try {
                const res = await api.get(`/universities/${id}`);
                const data = res.data?.university || res.data?.data || (Array.isArray(res.data) ? res.data[0] : res.data);

                if (!data) {
                    setError("No university data found.");
                    return;
                }
                setUniversity(data);
            } catch (err) {
                console.error("Error pulling university details:", err);
                setError("Failed to load university details.");
            } finally {
                setLoading(false);
            }
        };

        fetchUniversity();
    }, [id]);

    const handleOpenSyllabus = (courseName) => {
        setActiveSyllabusCourse(courseName);
        setModalOpen(true);
    };

    const handleCloseSyllabus = () => {
        setModalOpen(false);
        setActiveSyllabusCourse("");
    };

    if (loading) return <div className="ud-center-loader-container">Loading Institution Profiles...</div>;
    if (error) return <div className="ud-center-loader-container ud-error-state-msg">{error}</div>;

    return (
        <div className="ud-global-page-frame">
            <Navbar />

            {/* NEW RE-ENGINEERED HERO SHOWCASE HEADER CANVAS */}
            <header className="ud-new-hero-canvas-banner">
                <div className="ud-new-hero-grid-mesh"></div>
                <div className="ud-new-hero-content-bounds">
                    <button onClick={() => navigate(-1)} className="ud-new-hero-back-trigger">
                        ← Back to Explore
                    </button>

                    <div className="ud-new-hero-badge-row">
                        <span className="ud-new-badge-pill-accent">★ {university?.rating || "4.6"} Institution Rating</span>
                        <span className="ud-new-badge-pill-solid">{university?.accreditation || "NAAC A+ Accredited"}</span>
                    </div>

                    <h1 className="ud-new-hero-display-title">
                        {university?.name || "Sharda University"}
                    </h1>

                    <p className="ud-new-hero-location-line">
                        <span>📍</span> {university?.location || "Greater Noida, Delhi NCR, India"}
                    </p>

                    <p className="ud-new-hero-narrative-paragraph">
                        {university?.description || "A premier multi-disciplinary private university offering comprehensive UG and PG programs. Known for its modern research infrastructure, global academic partnerships, and industry-aligned technical education models."}
                    </p>

                    <div className="ud-new-hero-actions-row">
                        <button className="ud-new-btn-primary-apply" onClick={() => navigate(`/student/apply/${id}`)}>
                            Apply Now — Secure Seat
                        </button>
                        <button className="ud-new-btn-secondary-save">
                            Save to Shortlist
                        </button>
                    </div>
                </div>
            </header>

            {/* METRICS METADATA HIGHLIGHT MAT */}
            <section className="ud-metrics-highlight-grid-container">
                <div className="ud-metric-data-card">
                    <h3>63k+</h3>
                    <p>Active Students</p>
                </div>
                <div className="ud-metric-data-card">
                    <h3>NIRF</h3>
                    <p>Top 100 Ranked</p>
                </div>
                <div className="ud-metric-data-card">
                    <h3>250+</h3>
                    <p>Global Partners</p>
                </div>
                <div className="ud-metric-data-card Highlighted">
                    <h3>1200+</h3>
                    <p>Elite Faculty</p>
                </div>
            </section>

            {/* MAIN BI-COLUMN CONTENT LAYOUT GRID */}
            <main className="ud-workspace-content-grid-layout">

                {/* LEFT PRIMARY PANEL BLOCK COLUMN */}
                <div className="ud-workspace-left-primary-column">

                    {/* Editorial About Profile Card */}
                    <section className="ud-profile-informational-card-block">
                        <h2 className="ud-block-heading-label-accented">About the Institution</h2>
                        <div className="ud-rich-editorial-text-wrapper">
                            <p>
                                {university?.about || "Established under the Sharda Group of Institutions, the university stands as a high-quality hub of higher learning in the Delhi NCR region. Spanning a sprawling multi-acre campus, it hosts students across diverse streams including engineering, healthcare, and corporate management. The institution focuses on outcome-based education, experiential lab learning, and robust placement frameworks that bridge academic milestones with industrial requirements."}
                            </p>
                        </div>
                        <div className="ud-profile-meta-parameters-inline-grid-footer">
                            <div><span>UNIVERSITY TYPE</span><strong>Private University</strong></div>
                            <div><span>ESTABLISHED</span><strong>2009</strong></div>
                            <div><span>ACCREDITATION</span><strong>UGC, NAAC, IAU</strong></div>
                        </div>
                    </section>

                    {/* Interactive Program and Fees Curriculum Table Card Panel */}
                    <section className="ud-profile-informational-card-block SpecNoPadding">
                        <div className="ud-block-header-with-search-element-row">
                            <h2 className="ud-block-heading-label-accented BoxedTitle">Available Programs & Fee Structure</h2>
                            <div className="ud-block-embedded-search-input-box">
                                <input type="text" placeholder="Search dynamic streams..." className="ud-block-embedded-search-field" />
                            </div>
                        </div>

                        <div className="ud-curriculum-departmental-table-container-wrapper">
                            <table className="ud-curriculum-native-data-table">
                                <thead>
                                    <tr>
                                        <th>Course & Program Discipline</th>
                                        <th>Level & Duration</th>
                                        <th>Annual Tuition</th>
                                        <th style={{ textAlign: "right" }}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {university?.courses?.length ? (
                                        university.courses.map((courseItem, idx) => (
                                            <tr key={idx}>
                                                <td>
                                                    <div className="ud-table-cell-title-primary">{courseItem}</div>
                                                    <div className="ud-table-cell-subtitle-secondary">Full-Time Academic Stream</div>
                                                </td>
                                                <td><span className="ud-table-duration-pill">UG / PG Course</span></td>
                                                <td>
                                                    <div className="ud-table-cell-tuition-emphasis">Regular Scale</div>
                                                    <div className="ud-table-cell-subtitle-secondary">Varies by branch allocation</div>
                                                </td>
                                                <td style={{ textAlign: "right" }}>
                                                    <div className="ud-table-cell-actions-flex-row">
                                                        <button
                                                            className="ud-table-secondary-btn-view"
                                                            onClick={() => handleOpenSyllabus(courseItem)}
                                                        >
                                                            View Syllabus
                                                        </button>
                                                        <button className="ud-table-primary-btn-apply" onClick={() => navigate(`/student/apply/${id}`)}>
                                                            Apply
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        /* Fallback Static Row if database object is partially blank */
                                        <tr>
                                            <td>
                                                <div className="ud-table-cell-title-primary">B.Tech Computer Science & Engineering</div>
                                                <div className="ud-table-cell-subtitle-secondary">Specialization: AI, ML & Cyber Security</div>
                                            </td>
                                            <td><span className="ud-table-duration-pill">UG • 4 Years</span></td>
                                            <td>
                                                <div className="ud-table-cell-tuition-emphasis">₹2,20,000 /yr</div>
                                                <div className="ud-table-cell-subtitle-secondary">+ ₹20,000 Admin Fee</div>
                                            </td>
                                            <td style={{ textAlign: "right" }}>
                                                <div className="ud-table-cell-actions-flex-row">
                                                    <button
                                                        className="ud-table-secondary-btn-view"
                                                        onClick={() => handleOpenSyllabus("B.Tech Computer Science & Engineering")}
                                                    >
                                                        View Syllabus
                                                    </button>
                                                    <button className="ud-table-primary-btn-apply" onClick={() => navigate(`/student/apply/${id}`)}>Apply</button>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </section>

                </div>

                {/* RIGHT SIDEBAR PANEL COLUMN */}
                <div className="ud-workspace-right-supplementary-sidebar-column">

                    {/* Cost Matrix Framework Box */}
                    <div className="ud-sidebar-metrics-card-panel-block">
                        <div className="ud-sidebar-nested-metric-row-line">
                            <div className="ud-sidebar-nested-metric-label-group">
                                <h4>Cost of Attendance Budget</h4>
                                <p>{university?.costOfLiving || "₹90,000 - ₹2,40,000 / year"}</p>
                            </div>
                        </div>
                        <hr className="ud-sidebar-divider-line" />
                        <div className="ud-sidebar-nested-metric-row-line">
                            <div className="ud-sidebar-nested-metric-label-group">
                                <h4>Academic Admission Cut-offs</h4>
                                <ul className="ud-sidebar-eligibility-nested-clean-list">
                                    {university?.eligibility?.map((crit, cIdx) => (
                                        <li key={cIdx}>{crit}</li>
                                    )) || (
                                            <li>Basic academic qualification match required.</li>
                                        )}
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Infrastructure & Amenities Checklist Panel */}
                    <section className="ud-profile-informational-card-block SpaceTopAdjusted">
                        <h2 className="ud-block-heading-label-accented">Campus Infrastructure</h2>
                        <ul className="ud-sidebar-infrastructure-native-list-element">
                            {university?.facilities?.map((facilityItem, idx) => (
                                <li key={idx}>
                                    <span className="ud-sidebar-list-bullet-vector">✓</span>
                                    <span className="ud-sidebar-list-item-text">{facilityItem}</span>
                                </li>
                            )) || (
                                    <li>No facilities profile metrics allocated.</li>
                                )}
                        </ul>
                    </section>

                    {/* Assistance Module Core Card Banner */}
                    <div className="ud-sidebar-assistance-banner-callout-widget-module">
                        <div className="ud-assistance-badge-avatar-icon-element">✉</div>
                        <h4>Need Help with your Admission?</h4>
                        <p>Our specialized academic advisors are ready to guide you across documentation verification, scholarship matrices, and secure booking seats with 100% transparency.</p>
                        <button
                            type="button"
                            className="ud-assistance-action-btn-trigger"
                            onClick={() => navigate("/consultation")}
                        >
                            Start Online Consultation
                        </button>

                    </div>

                </div>

            </main>

            {/* DUMMY SYLLABUS LIGHTBOX OVERLAY POPUP MODAL */}
            {modalOpen && (
                <div className="ud-modal-overlay-backdrop-container" onClick={handleCloseSyllabus}>
                    <div className="ud-modal-popup-surface-card" onClick={(e) => e.stopPropagation()}>
                        <header className="ud-modal-surface-header-bar">
                            <div>
                                <span className="ud-modal-meta-label-tag">ACADEMIC CURRICULUM</span>
                                <h3 className="ud-modal-surface-main-title">{activeSyllabusCourse}</h3>
                            </div>
                            <button className="ud-modal-close-trigger-btn" onClick={handleCloseSyllabus}>✕</button>
                        </header>

                        <main className="ud-modal-surface-body-workspace">
                            <p className="ud-modal-intro-text-line">
                                Showing sample structural credit blueprints and major subjects mapped for the upcoming 2026 framework sessions.
                            </p>

                            <div className="ud-modal-dummy-timeline-grid">
                                <div className="ud-modal-timeline-node-card">
                                    <span className="ud-timeline-semester-pill">SEMESTER I & II</span>
                                    <h4>Foundation & Core Engineering Elements</h4>
                                    <p>Applied Computational mathematics, Physics Lab Foundations, Structured Systems Programming languages, and introductory mechanics tracks. (42 Credits total)</p>
                                </div>
                                <div className="ud-modal-timeline-node-card">
                                    <span className="ud-timeline-semester-pill">SEMESTER III & IV</span>
                                    <h4>Advanced Stream Specializations</h4>
                                    <p>Data Structures & Algorithms, Database Architecture Design (DBMS), Discrete mathematical proofs, and Object-Oriented software architectures. (44 Credits total)</p>
                                </div>
                                <div className="ud-modal-timeline-node-card WorkInProgress">
                                    <span className="ud-timeline-semester-pill Elective">ELECTIVES AVAILABLE</span>
                                    <h4>Industry Internships & Capstone Submissions</h4>
                                    <p>Cloud architecture design optimization, full-stack pipeline development tracks, and industrial project documentation frameworks.</p>
                                </div>
                            </div>
                        </main>

                        <footer className="ud-modal-surface-action-footer-bar">
                            <button className="ud-modal-download-dummy-pdf-btn" onClick={() => alert("Syllabus PDF file download initiated successfully.")}>
                                Download Full Syllabus Schema (PDF)
                            </button>
                        </footer>
                    </div>
                </div>
            )}

            <Footer />
        </div>
    );
}