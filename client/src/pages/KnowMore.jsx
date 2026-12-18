import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../styles/knowmore.css";

export default function KnowMore() {
    const { id } = useParams();
    const navigate = useNavigate();

    // Exact data mapped directly to match the design presentation items
    const course = {
        title: "BSc in Computer Science & AI",
        category: "Engineering",
        level: "Undergraduate (UG)",
        duration: "48 Months | 4 Years",
        fee: "$32,000",
        overviewFirstParagraph: "The Bachelor of Science in Computer Science & Artificial Intelligence at our partner institutions is designed to prepare the next generation of innovators. As global industries undergo a digital-first transformation, the demand for specialists who can bridge the gap between traditional software engineering and complex machine learning models has never been higher.",
        overviewSecondParagraph: "This curriculum focuses on robust foundational knowledge—algorithms, data structures, and system design—while immersing students in the cutting-edge worlds of neural networks, natural language processing, and autonomous systems.",
        eligibilityItems: [
            "High School Diploma (K-12) with a focus on Mathematics and Physics.",
            "Minimum GPA of 3.0 on a 4.0 scale or equivalent national standard.",
            "Standardized Tests (Optional): SAT or ACT scores may strengthen the application."
        ],
        opportunities: [
            { title: "AI Researcher", desc: "Designing neural architectures and models.", icon: "🧠" },
            { title: "ML Engineer", desc: "Deploying scalable machine learning pipelines.", icon: "<>" },
            { title: "Data Scientist", desc: "Extracting insights from large unstructured datasets.", icon: "📊" },
            { title: "Robotics Software", desc: "Programming autonomous mobile agents.", icon: "🤖" },
            { title: "Solutions Architect", desc: "Building enterprise-grade cloud systems.", icon: "☁️" },
            { title: "Ethical AI Consultant", desc: "Ensuring bias-free and responsible AI usage.", icon: "🛡️" }
        ]
    };

    return (
        <div className="km-root-canvas">
            {/* IMMERSIVE HERO BLOCK SECTION */}
            <header className="km-hero-header-panel">
                <div className="km-hero-central-container">

                    {/* Rounded Meta Pill Badges Line */}
                    <div className="km-hero-meta-badges-row">
                        <span className="km-hero-pill-badge">{course.category}</span>
                        <span className="km-hero-pill-badge">{course.level}</span>
                        <span className="km-hero-pill-badge-iconic">
                            <span className="km-clock-glyph">🕒</span> {course.duration}
                        </span>
                    </div>

                    {/* Exact Title Rendering */}
                    <h1 className="km-hero-main-title">{course.title}</h1>

                    <p className="km-hero-subtitle-pitch">
                        Pioneer the future of technology with a specialized degree blending core computing principles with advanced artificial intelligence.
                    </p>
                </div>
            </header>

            {/* MAIN DATA DETAILS GRID LAYOUT AREA */}
            <main className="km-main-content-body">

                {/* 1. COURSE OVERVIEW CARD */}
                <section className="km-detailed-feature-card">
                    <h2 className="km-card-section-heading">
                        <span className="km-heading-vector-icon">ℹ️</span> Course Overview
                    </h2>
                    <div className="km-overview-paragraphs-wrapper">
                        <p>{course.overviewFirstParagraph}</p>
                        <p>{course.overviewSecondParagraph}</p>
                    </div>
                </section>

                {/* 2. SPLIT ENTRY ROW: ELIGIBILITY & ESTIMATED FEES */}
                <div className="km-split-data-cards-row">

                    {/* Eligibility Subsection Block */}
                    <div className="km-detailed-feature-card km-split-block-half">
                        <h2 className="km-card-section-heading">
                            Eligibility
                        </h2>
                        <ul className="km-eligibility-bullet-checklist">
                            {course.eligibilityItems.map((item, idx) => (
                                <li key={idx} className="km-eligibility-checklist-item">
                                    <span className="km-checklist-verified-tick">✓</span>
                                    <span className="km-checklist-text-content">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Estimated Tuition Cost Subsection Block */}
                    <div className="km-detailed-feature-card km-split-block-half">
                        <h2 className="km-card-section-heading">
                            <span className="km-heading-vector-icon">💳</span> Estimated Fees
                        </h2>

                        <div className="km-tuition-inner-highlight-plate">
                            <span className="km-tuition-label-subheading">ANNUAL TUITION</span>
                            <div className="km-tuition-numeric-display">
                                <span className="km-tuition-currency-value">{course.fee}</span>
                                <span className="km-tuition-period-cadence">/ year</span>
                            </div>
                        </div>

                        <p className="km-tuition-disclaimer-footnote-text">
                            *Fees may vary by campus location and intake year. Scholarship opportunities are available based on merit.
                        </p>
                    </div>
                </div>

                {/* 3. CAREER OPPORTUNITIES MATRIX SECTION */}
                <section className="km-detailed-feature-card">
                    <h2 className="km-card-section-heading">
                        <span className="km-heading-vector-icon">💼</span> Career Opportunities
                    </h2>

                    <div className="km-career-opportunities-matrix-grid">
                        {course.opportunities.map((opp, idx) => (
                            <div key={idx} className="km-career-sub-quadrant-card">
                                <div className="km-career-quadrant-icon-frame">{opp.icon}</div>
                                <h3 className="km-career-quadrant-title">{opp.title}</h3>
                                <p className="km-career-quadrant-description">{opp.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* 4. CONVERSION ADVISORY FOOTER CARD */}
                <section className="km-sticky-action-engagement-banner-plate">
                    <div className="km-engagement-text-grouping">
                        <h3>Need Help Choosing This Course?</h3>
                        <p>Our academic advisors can help you understand the curriculum depth, and career trajectories associated with this program.</p>
                    </div>

                    <button
                        type="button"
                        onClick={() => navigate("/consultation")}
                        className="km-banner-action-consultation-trigger-btn"
                    >
                        Talk to Expert <span className="km-cta-arrow-vector-symbol">→</span>
                    </button>
                </section>

            </main>

            {/* SYSTEM LEGAL BASEFOOTER STRIP */}
            <footer className="km-global-system-legal-basefooter">
                <span>Edu.ProvatSoft © 2026</span>
            </footer>
        </div>
    );
}