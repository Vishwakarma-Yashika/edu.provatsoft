import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/universities.css";

export default function ExploreUniversities() {
    const navigate = useNavigate();

    // The EXACT 4 datasets you provided - now acting as the exclusive, single source of truth
    const universities = [
        {
            id: 1,
            name: "Sharda University",
            location: "Greater Noida, India",
            rating: "4.6/5",
            accreditation: "NAAC A+",
            fees: "₹2.8 LPA",
            courses: ["Computer Science", "AI & ML", "Cyber Security", "Data Science"]
        },
        {
            id: 2,
            name: "Chandigarh University",
            location: "Chandigarh, India",
            rating: "4.5/5",
            accreditation: "NAAC A+",
            fees: "₹3.2 LPA",
            courses: ["Engineering", "Management", "Law", "Design"]
        },
        {
            id: 3,
            name: "Brainware University",
            location: "Kolkata, India",
            rating: "4.2/5",
            accreditation: "NAAC A",
            fees: "₹2.1 LPA",
            courses: ["Computer Science", "AI", "Biotechnology", "Commerce"]
        },
        {
            id: 4,
            name: "Noida International University",
            location: "Noida, India",
            rating: "4.3/5",
            accreditation: "NAAC B+",
            fees: "₹2.5 LPA",
            courses: ["Law", "MBA", "Engineering", "Nursing"]
        }
    ];

    // Search and filter states
    const [search, setSearch] = useState("");
    const [selectedLocation, setSelectedLocation] = useState("");
    const [selectedAccreditation, setSelectedAccreditation] = useState("");
    const [maxFees, setMaxFees] = useState("");
    const [minRating, setMinRating] = useState("");

    // Helper function to extract numeric value from fees string (e.g., "₹2.8 LPA" -> 2.8)
    const parseFeesValue = (feesStr) => {
        if (!feesStr) return 0;
        const matched = feesStr.replace(/[^0-9.]/g, "");
        return parseFloat(matched) || 0;
    };

    // Helper function to extract numeric value from rating string (e.g., "4.6/5" -> 4.6)
    const parseRatingValue = (ratingStr) => {
        if (!ratingStr) return 0;
        const matched = ratingStr.split("/")[0];
        return parseFloat(matched) || 0;
    };

    // Filtering system targeting the 4 static entries
    const filtered = universities.filter((u) => {
        const matchesSearch = u.name.toLowerCase().includes(search.toLowerCase()) ||
            u.courses.some(c => c.toLowerCase().includes(search.toLowerCase()));

        const matchesLocation = selectedLocation ? u.location.toLowerCase().includes(selectedLocation.toLowerCase()) : true;
        const matchesAccreditation = selectedAccreditation ? u.accreditation.toLowerCase() === selectedAccreditation.toLowerCase() : true;
        const matchesFees = maxFees ? parseFeesValue(u.fees) <= parseFloat(maxFees) : true;
        const matchesRating = minRating ? parseRatingValue(u.rating) >= parseFloat(minRating) : true;

        return matchesSearch && matchesLocation && matchesAccreditation && matchesFees && matchesRating;
    });

    const handleClearFilters = () => {
        setSearch("");
        setSelectedLocation("");
        setSelectedAccreditation("");
        setMaxFees("");
        setMinRating("");
    };

    return (
        <div className="un-global-wrapper">

            {/* HERO CANVAS HEADER */}
            <header className="un-hero-banner-section">
                <div className="un-hero-inner-bounds">
                    <button onClick={() => navigate(-1)} className="un-hero-back-nav-trigger">
                        ← Back to Home
                    </button>
                    <h1 className="un-hero-display-heading">EXPLORE UNIVERSITIES</h1>
                    <p className="un-hero-caption-subtext">
                        Browse our curated selection of prestigious institutions. Filter instantly by location, accreditation tiers, annual fees budget, or user ratings.
                    </p>
                </div>
            </header>

            {/* ENHANCED SEARCH AND FILTER BAR (No emojis inside inputs/dropdowns) */}
            <section className="un-toolbar-floating-card">
                <div className="un-search-input-wrapper-row">
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search by university name or specific courses..."
                        className="un-search-native-input"
                    />
                </div>

                <div className="un-filter-selectors-grid-row">
                    {/* Location Dropdown */}
                    <div className="un-select-box-styled-container">
                        <select
                            value={selectedLocation}
                            onChange={(e) => setSelectedLocation(e.target.value)}
                            className="un-select-box-native"
                        >
                            <option value="">Location (All)</option>
                            <option value="Greater Noida">Greater Noida</option>
                            <option value="Chandigarh">Chandigarh</option>
                            <option value="Kolkata">Kolkata</option>
                            <option value="Noida">Noida</option>
                        </select>
                    </div>

                    {/* Accreditation Dropdown */}
                    <div className="un-select-box-styled-container">
                        <select
                            value={selectedAccreditation}
                            onChange={(e) => setSelectedAccreditation(e.target.value)}
                            className="un-select-box-native"
                        >
                            <option value="">Accreditation (All)</option>
                            <option value="NAAC A+">NAAC A+</option>
                            <option value="NAAC A">NAAC A</option>
                            <option value="NAAC B+">NAAC B+</option>
                        </select>
                    </div>

                    {/* Fees Budget Ceiling Dropdown */}
                    <div className="un-select-box-styled-container">
                        <select
                            value={maxFees}
                            onChange={(e) => setMaxFees(e.target.value)}
                            className="un-select-box-native"
                        >
                            <option value="">Max Fees (All)</option>
                            <option value="2.2">Under ₹2.2 LPA</option>
                            <option value="2.6">Under ₹2.6 LPA</option>
                            <option value="3.0">Under ₹3.0 LPA</option>
                            <option value="3.5">Under ₹3.5 LPA</option>
                        </select>
                    </div>

                    {/* Rating Dropdown */}
                    <div className="un-select-box-styled-container">
                        <select
                            value={minRating}
                            onChange={(e) => setMinRating(e.target.value)}
                            className="un-select-box-native"
                        >
                            <option value="">Rating (All)</option>
                            <option value="4.5">4.5+ Stars</option>
                            <option value="4.3">4.3+ Stars</option>
                            <option value="4.0">4.0+ Stars</option>
                        </select>
                    </div>

                    {(search || selectedLocation || selectedAccreditation || maxFees || minRating) && (
                        <button
                            type="button"
                            onClick={handleClearFilters}
                            className="un-toolbar-clear-action-trigger"
                        >
                            Clear All
                        </button>
                    )}
                </div>
            </section>

            {/* MAIN CONTENT WORKSPACE AREA */}
            <main className="un-grid-workspace-layout-area">
                {filtered.length === 0 ? (
                    <div className="un-workspace-empty-state-card">
                        <span className="un-empty-state-glyph">🏛️</span>
                        <h3>No Matching Universities Found</h3>
                        <p>Try resetting the custom filters or modifying your search text fields.</p>
                        <button onClick={handleClearFilters} className="un-empty-state-reset-btn">
                            Reset Search Constraints
                        </button>
                    </div>
                ) : (
                    <div className="un-institutions-responsive-grid">
                        {filtered.map((uni) => (
                            <article className="un-institution-premium-card" key={uni.id}>

                                {/* Top Metadata Layout Badge Row */}
                                <div className="un-card-badges-alignment-row">
                                    <span className="un-badge-pill un-badge-pill-location">
                                        📍 {uni.location}
                                    </span>
                                    <span className="un-badge-pill un-badge-pill-rank">
                                        ⭐ {uni.rating}
                                    </span>
                                </div>

                                {/* Main Title Header Group */}
                                <header className="un-card-header-identity-group">
                                    <h2 className="un-card-institution-primary-title">
                                        {uni.name}
                                    </h2>
                                    <div className="un-card-supplementary-meta-strip">
                                        <span className="un-meta-strip-item-element">
                                            🎓 Accreditation Status: <strong>{uni.accreditation}</strong>
                                        </span>
                                    </div>
                                </header>

                                {/* Specifications Block Panel */}
                                <div className="un-card-parameters-summary-panel">
                                    <div className="un-parameter-metric-data-line">
                                        <span className="un-parameter-metric-label">Average Annual Fees:</span>
                                        <span className="un-parameter-metric-value-emphasis">{uni.fees}</span>
                                    </div>

                                    <div className="un-parameter-metric-data-line un-parameter-block-stack">
                                        <span className="un-parameter-metric-label">Available Programs & Streams:</span>
                                        <div className="un-courses-pill-inline-row">
                                            {uni.courses.map((course, cIdx) => (
                                                <span key={cIdx} className="un-course-item-inline-tag">
                                                    {course}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Routing Button Card Footer */}
                                <footer className="un-card-action-routing-footer-layer">
                                    <button
                                        type="button"
                                        className="un-premium-action-navigation-btn"
                                        onClick={() => navigate(`/university/${uni.id}`)}
                                    >
                                        <span className="un-btn-label-text-span">View University Details</span>
                                        <span className="un-btn-arrow-vector-symbol">→</span>
                                    </button>
                                </footer>

                            </article>
                        ))}
                    </div>
                )}
            </main>

            {/* BASE SYSTEM FOOTER */}
            <footer className="un-global-system-legal-basefooter">
                <span>Edu.ProvatSoft © 2026</span>
            </footer>
        </div>
    );
}