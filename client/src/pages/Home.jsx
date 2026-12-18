import { useNavigate } from "react-router-dom";
import { useState } from "react";

import Navbar from "../components/Navbar";
import AnnouncementBar from "../components/AnnouncementBar";
import Features from "../components/Features";
import Footer from "../components/Footer";
import KPISection from "../components/KPISection";
import AdmissionJourney from "../components/AdmissionJourney";
import Successimages from "../components/Succesimages";
import TrustSection from "../components/TrustSection";

import coursesImg from "../assets/courses.png";
import universityImg from "../assets/Universityimage.jpg";
import Connections from "../components/Connections";

import "../styles/home.css";
import consultationImg from "../assets/consultation.jpg";
function Home() {

    const navigate = useNavigate();
    const [showConsult, setShowConsult] = useState(false);

    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    return (
        <div>

            <Navbar />
            <AnnouncementBar />

            {/* HERO */}
            <section className="hero-section">
                <div className="hero-overlay"></div>

                <div className="hero-content">
                    <div className="hero-left">
                        <div className="hero-badge">
                            Career Guidance • Admissions • Success
                        </div>

                        <h1>
                            Building Futures <br /> Beyond Admissions
                        </h1>

                        <h3>
                            From choosing the right career path to gaining real-world experience.
                        </h3>
                    </div>

                    <div className="hero-cta">
                        <button
                            className="apply-btn"
                            onClick={() => navigate("/register")}
                        >
                            Apply Now
                        </button>

                        <button
                            className="consult-btn"
                            onClick={() => setShowConsult(true)}
                        >
                            Book Free Consultation
                        </button>
                    </div>
                </div>
            </section>

            <KPISection />
            <Features />
            <AdmissionJourney />
            <Successimages />
            <Connections />
            <TrustSection />

            {/* COURSES */}
            <section className="zigzag-section light-bg">
                <div className="zigzag-container">

                    <div className="zigzag-image">
                        <img src={coursesImg} alt="Courses" />
                    </div>

                    <div className="zigzag-content">
                        <h2>Explore Courses</h2>

                        <p>
                            Discover undergraduate, postgraduate and professional programs
                            tailored for your future career.
                        </p>

                        <button
                            className="zigzag-btn"
                            onClick={() => {
                                !token ? navigate("/login") : navigate("/courses");
                            }}
                        >
                            Explore Courses
                        </button>
                    </div>

                </div>
            </section>

            {/* UNIVERSITIES */}
            <section className="zigzag-section">

                <div className="zigzag-container reverse">

                    <div className="zigzag-image">
                        <img src={universityImg} alt="Universities" />
                    </div>

                    <div className="zigzag-content">
                        <h2>Explore Universities</h2>

                        <p>
                            Compare top universities, programs and locations to make
                            confident admission decisions.
                        </p>

                        <button
                            className="zigzag-btn"
                            onClick={() => {
                                !token ? navigate("/login") : navigate("/explore-universities");
                            }}
                        >
                            Browse Universities
                        </button>
                    </div>

                </div>
            </section>

            <section className="cta-section">

                <div className="cta-box">

                    <div className="cta-content">

                        <div className="cta-text">

                            <h2>Need Expert Guidance?</h2>

                            <p>
                                Our expert counselors help students choose the right university,
                                course and career path through personalized one-to-one guidance.
                            </p>

                            <div className="cta-features">
                                <span>✓ 1:1 Guidance</span>
                                <span>✓ Profile Evaluation</span>
                                <span>✓ Admission Support</span>
                            </div>

                            <button
                                className="cta-btn"
                                onClick={() => navigate("/consultation")}
                            >
                                Book Free Consultation
                            </button>

                        </div>

                        <div className="cta-image-wrapper">

                            <img
                                src={consultationImg}
                                alt="Consultation"
                                className="cta-image"
                            />

                        </div>

                    </div>

                </div>

            </section>
            {/* MODAL */}
            {showConsult && (
                <div className="modal-overlay" onClick={() => setShowConsult(false)}>
                    <div className="modal-box" onClick={(e) => e.stopPropagation()}>

                        <h2>Book Free Consultation</h2>

                        <input type="text" placeholder="Full Name" />
                        <input type="email" placeholder="Email" />
                        <input type="tel" placeholder="Phone" />

                        <button className="submit-btn">
                            Submit
                        </button>

                    </div>
                </div>
            )}
            <Footer />



        </div>
    );
}

export default Home;