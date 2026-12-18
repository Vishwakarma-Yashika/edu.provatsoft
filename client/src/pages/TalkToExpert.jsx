import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/talkToExpert.css";

export default function TalkToExpert() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        phoneNumber: "",
        preferredCourse: "",
        currentEducation: "",
        additionalNotes: ""
    });

    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Consultation Request Submitted: ", formData);
        setIsSubmitted(true);
    };

    return (
        <div className="talk-expert-root">

            {/* BACK TO DASHBOARD NAVIGATION ROW */}
            <div className="back-navigation-axis">
                <button onClick={() => navigate("/student/home")} className="btn-back-dashboard">
                    <span className="arrow-icon">←</span>Home
                </button>
            </div>

            {/* Header Area */}
            <header className="talk-expert-header">
                <h1>Book a Free Consultation</h1>
                <p>Provide your details below, and one of our senior academic advisors will reach out to map your global education roadmap.</p>
            </header>

            {/* Form Section */}
            <main className="form-container-card">
                {isSubmitted ? (
                    <div className="form-success-state">
                        <div className="success-icon-badge">✨</div>
                        <h2>Application Received!</h2>
                        <p>Thank you for reaching out. An admission counselor will contact you via phone or email within the next 24 business hours.</p>
                        <button onClick={() => navigate("/student/applications")} className="btn-success-back">
                            Go to Applications
                        </button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="expert-consultation-form">
                        <div className="form-fields-grid">
                            {/* Full Name */}
                            <div className="form-group">
                                <label htmlFor="fullName">Full Name *</label>
                                <input
                                    type="text"
                                    id="fullName"
                                    name="fullName"
                                    required
                                    placeholder="e.g., Alex Rivers"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                />
                            </div>

                            {/* Email Address */}
                            <div className="form-group">
                                <label htmlFor="email">Email Address *</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    required
                                    placeholder="name@example.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                            </div>

                            {/* Phone Number */}
                            <div className="form-group">
                                <label htmlFor="phoneNumber">Phone / WhatsApp Number *</label>
                                <input
                                    type="tel"
                                    id="phoneNumber"
                                    name="phoneNumber"
                                    required
                                    placeholder="Include country code"
                                    value={formData.phoneNumber}
                                    onChange={handleChange}
                                />
                            </div>

                            {/* Preferred Stream / Course */}
                            <div className="form-group">
                                <label htmlFor="preferredCourse">Intended Field of Study *</label>
                                <select
                                    id="preferredCourse"
                                    name="preferredCourse"
                                    required
                                    value={formData.preferredCourse}
                                    onChange={handleChange}
                                >
                                    <option value="" disabled>Select your field</option>
                                    <option value="cs-it">Computer Science & Information Technology</option>
                                    <option value="engineering">Engineering & Advanced Technology</option>
                                    <option value="business">Business Administration & Management</option>
                                    <option value="data-science">Data Science & Analytics</option>
                                    <option value="architecture">Sustainable Architecture</option>
                                </select>
                            </div>

                            {/* Current Education Qualification */}
                            <div className="form-group full-width">
                                <label htmlFor="currentEducation">Current Educational Background *</label>
                                <input
                                    type="text"
                                    id="currentEducation"
                                    name="currentEducation"
                                    required
                                    placeholder="e.g., Pursuing B.Tech CSE (4th Semester) / High School Graduate"
                                    value={formData.currentEducation}
                                    onChange={handleChange}
                                />
                            </div>

                            {/* Additional Information Box */}
                            <div className="form-group full-width">
                                <label htmlFor="additionalNotes">Specific Queries or University Preferences (Optional)</label>
                                <textarea
                                    id="additionalNotes"
                                    name="additionalNotes"
                                    rows="4"
                                    placeholder="Tell us about your target universities, scholarship expectations, or country preferences..."
                                    value={formData.additionalNotes}
                                    onChange={handleChange}
                                ></textarea>
                            </div>
                        </div>

                        {/* Action Submit Buttons */}
                        <div className="form-action-row">
                            <button type="button" onClick={() => navigate(-1)} className="btn-cancel-form">
                                Cancel
                            </button>
                            <button type="submit" className="btn-submit-form">
                                Schedule My Session
                            </button>
                        </div>
                    </form>
                )}
            </main>

            {/* Micro-Disclaimer Footer */}
            <footer className="talk-expert-footer">
                🔒 Your personal and academic details are securely protected and shared only with verified institutional partners.
            </footer>
        </div>
    );
}