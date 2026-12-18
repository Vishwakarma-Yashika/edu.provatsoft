import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/consultation.css";

export default function ConsultationServices() {
    const navigate = useNavigate();

    const services = [
        {
            icon: "🎓",
            title: "Admission Guidance",
            desc: "Navigate complex university requirements with our strategic application planning and expert selection advice."
        },
        {
            icon: "💳",
            title: "Visa Support",
            desc: "Comprehensive documentation checklists and mock interview sessions to ensure your student visa process is seamless."
        },
        {
            icon: "💡",
            title: "Career & Course Mapping",
            desc: "Align your academic pursuits with long-term career goals through data-driven industry insights and academic mapping."
        },
        {
            icon: "💵",
            title: "Scholarship Assistance",
            desc: "Access exclusive funding opportunities and receive help in drafting compelling scholarship essays that stand out."
        },
        {
            icon: "📄",
            title: "Document Support",
            desc: "Professional review of SOPs, LORs, and resumes to highlight your unique strengths to admission committees."
        },
        {
            icon: "👤",
            title: "1-on-1 Counseling",
            desc: "Private, focused sessions with senior consultants to address your specific concerns and refine your strategy."
        }
    ];

    const highlights = [
        { icon: "🛡️", text: "Up to 60% Scholarships" },
        { icon: "⚡", text: "Fast-track Processing" },
        { icon: "💼", text: "Internship Guidance" },
        { icon: "🛫", text: "Pre-departure Support" }
    ];

    return (
        <div className="consultation-root">
            {/* Page Header */}
            <header className="consultation-header">
                <h1>Consultation Services</h1>
                <p>Get personalized guidance to simplify your admission journey and make confident academic decisions.</p>
            </header>

            {/* Services Grid */}
            <main className="services-grid">
                {services.map((service, index) => (
                    <div key={index} className="service-card">
                        <div className="service-icon-box">
                            {service.icon}
                        </div>
                        <div className="service-content">
                            <h3>{service.title}</h3>
                            <p>{service.desc}</p>
                        </div>
                    </div>
                ))}
            </main>

            {/* Perks / Highlights Ribbon Row */}
            <section className="perks-ribbon">
                {highlights.map((perk, index) => (
                    <div key={index} className="perk-item">
                        <span className="perk-icon">{perk.icon}</span>
                        <span className="perk-text">{perk.text}</span>
                    </div>
                ))}
            </section>

            {/* Centralized CTA Bottom Card */}
            <section className="expert-guidance-footer">
                <div className="expert-card-inner">
                    <h2>Need Expert Guidance?</h2>
                    <p>Connect with our academic counselors and get a clear roadmap for your studies abroad.</p>
                    <button onClick={() => navigate('/talk-to-expert')} className="btn-talk-expert">
                        Talk to an Expert
                    </button>
                </div>
            </section>
        </div>
    );
}