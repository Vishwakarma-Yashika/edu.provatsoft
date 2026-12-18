import React from 'react';
import '../styles/about.css';
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import aboutBg from '../assets/aboutbg.jpg';
import ceoPhoto from '../assets/ceo.jpg';

import student1 from '../assets/student1.jpeg';
import student2 from '../assets/student2.jpeg';
import student3 from '../assets/student3.jpeg';
import student4 from '../assets/student4.jpeg';
import student5 from '../assets/student5.jpeg';
import student6 from '../assets/student6.jpeg';
import student7 from '../assets/student7.jpeg';
import student8 from '../assets/student8.jpeg';
import student9 from '../assets/student9.jpeg';
import student10 from '../assets/student10.png';

const About = () => {

    const galleryImages = [
        student1, student2, student3, student4,
        student5,
        student6, student7, student8, student9, student10
    ];

    return (
        <>
            <Navbar />

            <div className="about-page-wrapper">

                {/* HERO */}
                <section
                    className="about-hero-section"
                    style={{ backgroundImage: `url(${aboutBg})` }}
                >
                    <div className="hero-overlay" />

                    <div className="hero-content">
                        <h1>About Edu.ProvatSoft</h1>
                        <p>
                            Bridging ambition and opportunity through global education guidance,
                            admissions support, and career transformation pathways.
                        </p>
                    </div>
                </section>

                {/* ABOUT PARAGRAPH */}
                <section className="about-text-section">
                    <div className="container">
                        <p>
                            Edu.Provatsoft is the educational consultancy wing of Provatsoft,
                            dedicated to guiding students  in pursuing higher education
                            opportunities abroad. We specialize in personalized counseling, university
                            admission assistance, and end-to-end support for students aiming to study
                            in reputed institutions across India and other countries.
                        </p>

                        <p>
                            With transparency and student success at the core, we have successfully
                            guided  students to esteemed universities. We ensure smooth application
                            processes, visa guidance, and seamless transition into international education systems.
                        </p>
                    </div>
                </section>

                {/* VISION + MISSION */}
                <section className="vm-section">
                    <div className="vm-card mission">
                        <h2>Our Mission</h2>
                        <p>
                            To empower students with transparent guidance and global opportunities.
                        </p>
                    </div>

                    <div className="vm-card vision">
                        <h2>Our Vision</h2>
                        <p>
                            To become a globally trusted education consultancy ecosystem.
                        </p>
                    </div>
                </section>

                {/* GALLERY */}
                <section className="gallery-section">
                    <h2>Student Journey</h2>

                    <div className="gallery-grid">
                        {galleryImages.map((img, i) => (
                            <div
                                key={i}
                                className={`gallery-item ${i === 4 ? "featured" : ""}`}
                            >
                                <img src={img} alt={`student-${i + 1}`} />
                            </div>
                        ))}
                    </div>
                </section>

                {/* CEO */}
                <section className="ceo-section">
                    <div className="ceo-card">
                        <img src={ceoPhoto} alt="CEO" />

                        <div>
                            <h2>Partho Protim Roy</h2>
                            <h4>Founder & CEO | System Architect | AI Innovator</h4>

                            <p>
                                Partho Protim Roy is the visionary Founder & CEO of ProvatSoft Ecosystem, a technology-driven platform focused on building intelligent digital systems and scalable solutions that drive real-world impact.
                                With deep expertise in software engineering, artificial intelligence, and system architecture, he specializes in creating transformative solutions using cutting-edge technologies including Natural Language Processing, Computer Vision, and automation systems. His work is centered on innovation, accessibility, and building solutions that deliver measurable, lasting impact.
                            </p>

                            <div className="tags">
                                <span>AI & ML</span>
                                <span>System Architecture</span>
                                <span>Leadership</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SOCIAL */}
                <section className="social">
                    <h2>Connect With Us</h2>

                    <div className="links">
                        {/* Instagram Card */}
                        <a
                            href="https://www.instagram.com/edu.provatsoft/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <div className="icon-circle">
                                <i className="fab fa-instagram"></i>
                            </div>
                            <h3>Instagram</h3>
                            <p>@provatsoft.education</p>
                        </a>

                        {/* Facebook Card */}
                        <a
                            href="https://www.facebook.com/edu.provatsoft"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <div className="icon-circle">
                                <i className="fab fa-facebook-f"></i>
                            </div>
                            <h3>Facebook</h3>
                            <p>Stay Connected & Community Updates</p>
                        </a>

                        {/* LinkedIn Card */}
                        <a
                            href="https://www.linkedin.com/showcase/edu-provatsoft/about/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <div className="icon-circle">
                                <i className="fab fa-linkedin-in"></i>
                            </div>
                            <h3>LinkedIn</h3>
                            <p>Professional Network & Updates</p>
                        </a>
                    </div>
                </section>
            </div>

            <Footer />
        </>
    );
};

export default About;