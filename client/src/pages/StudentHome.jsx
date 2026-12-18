import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/studentHome.css";

// Dynamic Asset Pipeline
import heroBg from "../assets/Studenthomebg.png";
import courseImg from "../assets/courses.png";
import uniImg from "../assets/Universityimage.jpg";

export default function StudentHome() {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user")) || {};

    const steps = [
        { num: "01", title: "Complete Profile", desc: "Set up your personal and academic background details.", align: "left" },
        { num: "02", title: "Explore Universities", desc: "Compare world-ranked institutions across continents.", align: "right" },
        { num: "03", title: "Select Course", desc: "Find programs that align with your career goals.", align: "left" },
        { num: "04", title: "Upload Documents", desc: "Submit transcripts, SOPs, and recommendation letters.", align: "right" },
        { num: "05", title: "Submit Application", desc: "Final review and digital submission to universities.", align: "left" },
        { num: "06", title: "Verification", desc: "Universities verify your academic credentials.", align: "right" },
        { num: "07", title: "Pay Fees", desc: "Secure payment for application and tuition fees.", align: "left" },
        { num: "08", title: "Admission Confirmation", desc: "Receive your offer letter and welcome package.", align: "right" }
    ];

    return (
        <div className="sh-container">

            {/* WRAPPER: EXTENDED HERO EXPERIENTIAL CANVAS */}
            <div className="sh-hero-canvas-wrapper" style={{ backgroundImage: `url(${heroBg})` }}>
                <div className="sh-canvas-overlay" />

                {/* 1. HERO MAIN BLOCK */}
                <header className="sh-hero-section">
                    <div className="sh-hero-inner">
                        <h1>Welcome back, {user.name ?? "Student"}</h1>
                        <p>Your global academic journey starts here. Discover prestigious universities and world-class programs tailored for your future.</p>
                        <div className="sh-hero-ctas">
                            <button onClick={() => navigate("/student/applications")} className="sh-btn-ui sh-btn-accent">View Applications</button>
                            <button onClick={() => navigate("/student/consultation")} className="sh-btn-ui sh-btn-trans">Book Consultation</button>
                        </div>
                    </div>
                </header>

                {/* 2. SPLIT SECTION: EXPLORE COURSES (Embedded inside canvas layout) */}
                <section className="sh-split-layout sh-split-courses">
                    <div className="sh-split-pane sh-pane-text">
                        <span className="sh-eyebrow">Academic Excellence</span>
                        <h2>Explore Courses</h2>
                        <p>Choose specialized programs across engineering, arts, medicine, and business. Our curated course list ensures the perfect match for your career aspirations.</p>
                        <button onClick={() => navigate("/courses")} className="sh-text-link">
                            Browse Courses <span className="sh-arrow">→</span>
                        </button>
                    </div>
                    <div className="sh-split-pane sh-pane-media">
                        <img src={courseImg} alt="Academic programs catalog preview" className="sh-editorial-img" />
                    </div>
                </section>
            </div>

            {/* 3. SPLIT SECTION: EXPLORE UNIVERSITIES (Transitioned into native clean background) */}
            <section className="sh-split-layout sh-split-universities sh-layout-reversed">
                <div className="sh-split-pane sh-pane-text">
                    <span className="sh-eyebrow">Global Network</span>
                    <h2>Explore Universities</h2>
                    <p>Discover and apply to prestigious universities across the globe.</p>
                    <button onClick={() => navigate("/explore-universities")} className="sh-text-link">
                        Browse Universities <span className="sh-arrow">→</span>
                    </button>
                </div>
                <div className="sh-split-pane sh-pane-media">
                    <img src={uniImg} alt="Global university network preview" className="sh-editorial-img" />
                </div>
            </section>

            {/* 4. ADMISSION JOURNEY SECTION */}
            <section className="sh-journey-section">
                <div className="sh-journey-heading">
                    <span className="sh-eyebrow">The Process</span>
                    <h2>Admission Journey</h2>
                </div>

                <div className="sh-timeline-engine">
                    {steps.map((step, index) => (
                        <div key={index} className={`sh-timeline-row sh-align-${step.align}`}>
                            <div className="sh-timeline-node">
                                <div className="sh-node-circle" />
                            </div>
                            <div className="sh-timeline-card-wrapper">
                                <div className="sh-step-num-back">{step.num}</div>
                                <div className="sh-step-details">
                                    <h3>{step.title}</h3>
                                    <p>{step.desc}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* 5. CONSULTATION SECTION */}
            <section className="sh-consult-section">
                <div className="sh-consult-card">
                    <h2>Need Expert Guidance?</h2>
                    <p>Our admissions consultants are ready to help you navigate your global academic pathway.</p>
                    <button onClick={() => navigate("/student/consultation")} className="sh-btn-ui sh-btn-dark">
                        Book Free Consultation
                    </button>
                </div>
            </section>

        </div>
    );
}