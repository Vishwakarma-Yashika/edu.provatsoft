import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/exploreCourses.css";

export default function ExploreCourses() {
    const navigate = useNavigate();

    // Replicating precise search and filter select states from your requested layout
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("");
    const [selectedArea, setSelectedArea] = useState("");
    const [selectedLevel, setSelectedLevel] = useState("");
    const [selectedCost, setSelectedCost] = useState("");
    const [selectedMode, setSelectedMode] = useState("");

    // Data map with fee, university, and unnecessary properties removed
    const coursesData = [
        {
            id: 1,
            category: "ENGINEERING",
            level: "UG",
            title: "Bachelor of Computer Science",
            duration: "36 Months | 3 Years"
        },
        {
            id: 2,
            category: "MANAGEMENT",
            level: "PG",
            title: "Master of Business Administration",
            duration: "24 Months | 2 Years"
        },
        {
            id: 3,
            category: "SCIENCES",
            level: "UG",
            title: "BSc in Molecular Biology",
            duration: "48 Months | 4 Years"
        },
        {
            id: 4,
            category: "ARTS",
            level: "UG",
            title: "BA in Digital Journalism",
            duration: "36 Months | 3 Years"
        },
        {
            id: 5,
            category: "COMMERCE",
            level: "UG",
            title: "B.Com in Applied Finance",
            duration: "36 Months | 3 Years"
        },
        {
            id: 6,
            category: "ENGINEERING",
            level: "PHD",
            title: "PhD in AI & Robotics",
            duration: "60 Months | 5 Years"
        }
    ];

    const handleClearFilters = () => {
        setSearchQuery("");
        setSelectedCategory("");
        setSelectedArea("");
        setSelectedLevel("");
        setSelectedCost("");
        setSelectedMode("");
    };

    // Filter Logic Core
    const filteredCourses = coursesData.filter((course) => {
        const matchesSearch = searchQuery === "" ||
            course.title.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesCategory = selectedCategory === "" || course.category === selectedCategory;
        const matchesLevel = selectedLevel === "" || course.level === selectedLevel;

        return matchesSearch && matchesCategory && matchesLevel;
    });

    return (
        <div className="ec-global-scope">
            {/* Immersive Emerald Hero Header Panel Canvas */}
            <header className="ec-hero-showcase-panel">
                <div className="ec-hero-content-frame">
                    <h1>EXPLORE COURSES</h1>
                    <p>
                        Discover programs aligned with your academic and career goals. Access
                        world-class education with our curated university partnerships.
                    </p>
                </div>
            </header>

            {/* Premium Control Center Filtering System Section Grid */}
            <div className="ec-filter-deck-wrapper">
                <div className="ec-filter-deck-card">
                    {/* Search Input Control Field Row */}
                    <div className="ec-search-field-control-container">
                        <span className="ec-lens-vector-graphic">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="11" cy="11" r="8"></circle>
                                <line x1="21" cy="21" x2="16.65" y2="16.65"></line>
                            </svg>
                        </span>
                        <input
                            type="text"
                            placeholder="Search by courses (eg. Bachelors of Science)"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="ec-main-search-input"
                        />
                    </div>

                    {/* Multi-Select Select Box Matrix Grid Row Line */}
                    <div className="ec-select-dropdown-matrix-line">
                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="ec-native-select-control"
                        >
                            <option value="">Course Type</option>
                            <option value="ENGINEERING">Engineering</option>
                            <option value="MANAGEMENT">Management</option>
                            <option value="SCIENCES">Sciences</option>
                            <option value="ARTS">Arts</option>
                            <option value="COMMERCE">Commerce</option>
                        </select>

                        <select
                            value={selectedArea}
                            onChange={(e) => setSelectedArea(e.target.value)}
                            className="ec-native-select-control"
                        >
                            <option value="">Area of Study</option>
                            <option value="cs">Computer Science</option>
                            <option value="biz">Business</option>
                            <option value="bio">Biology</option>
                        </select>

                        <select
                            value={selectedLevel}
                            onChange={(e) => setSelectedLevel(e.target.value)}
                            className="ec-native-select-control"
                        >
                            <option value="">Level of Study</option>
                            <option value="UG">Undergraduate (UG)</option>
                            <option value="PG">Postgraduate (PG)</option>
                            <option value="PHD">Doctorate (PhD)</option>
                        </select>

                        <select
                            value={selectedCost}
                            onChange={(e) => setSelectedCost(e.target.value)}
                            className="ec-native-select-control"
                        >
                            <option value="">Estimated Total Cost</option>
                            <option value="low">Under $2,000</option>
                            <option value="high">$2,000 & Above</option>
                        </select>

                        <select
                            value={selectedMode}
                            onChange={(e) => setSelectedMode(e.target.value)}
                            className="ec-native-select-control"
                        >
                            <option value="">Study Mode</option>
                            <option value="full">Full Time</option>
                            <option value="part">Part Time</option>
                        </select>
                    </div>

                    {/* Action Execution Interactivity Layer Elements */}
                    <div className="ec-filter-actions-footer-line">
                        <button type="button" onClick={handleClearFilters} className="ec-clear-all-action-trigger">
                            Clear all
                        </button>
                        <button type="button" className="ec-primary-search-submit-btn">
                            Search
                        </button>
                    </div>
                </div>
            </div>

            {/* Courses Result Canvas Section Grid */}
            <main className="ec-main-content-layout-area">
                {filteredCourses.length > 0 ? (
                    <div className="ec-courses-grid-system-layout">
                        {filteredCourses.map((course) => (
                            <div key={course.id} className="ec-academic-program-premium-card">
                                {/* Badges Cluster Line */}
                                <div className="ec-card-badges-alignment-row">
                                    <span className="ec-badge-pill ec-category-pill-type">{course.category}</span>
                                    <span className="ec-badge-pill ec-level-pill-type">{course.level}</span>
                                </div>

                                {/* Main Heading Content Group */}
                                <h2 className="ec-program-card-main-title">{course.title}</h2>

                                {/* Structural Metrics Line Items Row */}
                                <div className="ec-program-duration-metric-row">
                                    <span className="ec-duration-clock-icon-vector">
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                            <circle cx="12" cy="12" r="10"></circle>
                                            <polyline points="12 6 12 12 16 14"></polyline>
                                        </svg>
                                    </span>
                                    <span className="ec-duration-metric-text-label">{course.duration}</span>
                                </div>

                                {/* Premium Footer Action Alignment Block Section */}
                                <div className="ec-program-card-interactive-footer-block">
                                    <button
                                        type="button"
                                        onClick={() => navigate(`/courses/${course.id}`)}
                                        className="ec-premium-action-know-more-btn"
                                    >
                                        Know More <span className="ec-action-btn-arrow-vector">→</span>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="ec-grid-empty-fallback-state">
                        <h3>No Academic Programs Match Your Query</h3>
                        <p>Try clearing your parameters or selecting a different course category type layout window options layer.</p>
                    </div>
                )}

                {/* Classic Pagination Footer Section Strip Navigation Control Blocks */}
                <footer className="ec-pagination-navigation-row-strip">
                    <div className="ec-pagination-pills-button-group">
                        <button type="button" className="ec-pagination-arrow-step-btn" disabled>‹</button>
                        <button type="button" className="ec-pagination-numeric-pill-btn ec-active-page-state-pill">1</button>
                        <button type="button" className="ec-pagination-numeric-pill-btn">2</button>
                        <button type="button" className="ec-pagination-numeric-pill-btn">3</button>
                        <button type="button" className="ec-pagination-arrow-step-btn">›</button>
                    </div>
                </footer>
            </main>
        </div>
    );
}