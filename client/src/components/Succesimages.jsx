import React from "react";
import "../styles/successimages.css";
import { useNavigate } from "react-router-dom";
// Path Format: Import your local images directly from src/assets here
import galleryImg1 from "../assets/student3.jpeg";
import galleryImg2 from "../assets/student2.jpeg";
import galleryImg3 from "../assets/student1.jpeg";
import galleryImg4 from "../assets/student4.jpeg";
import galleryImg5 from "../assets/student5.jpeg";

export default function Successimages() {
    const navigate = useNavigate();
    const galleryItems = [
        galleryImg1,
        galleryImg2,
        galleryImg3,
        galleryImg4,
        galleryImg5
    ];

    // Tripled array list guarantees zero blank voids on ultra-wide screens during continuous rotation loop
    const marqueeList = [...galleryItems, ...galleryItems, ...galleryItems];

    return (
        <section className="landing-success-showcase">
            <div className="landing-showcase-tag">OUR SUCCESS STORIES</div>

            <header className="landing-showcase-header">
                <h2>Students Who Trusted Us</h2>
                <p>Real students. Real admissions. Real transformations through our guidance.</p>
            </header>

            {/* Pure Image Slider Axis Strip */}
            <div className="landing-marquee-viewport">
                <div className="landing-marquee-track">
                    {marqueeList.map((imageSrc, index) => (
                        <div key={index} className="landing-student-card">
                            <div className="landing-card-media">
                                <img
                                    src={imageSrc}
                                    alt={`Showcase Gallery Item ${index + 1}`}
                                    loading="lazy"
                                    /* Inline structural guard to prevent landscape clipping while preserving CSS hover effects */
                                    style={{ objectFit: "contain", backgroundColor: "#f8fafc" }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="landing-showcase-cta-wrapper">
                <button
                    className="landing-btn-view-all"
                    onClick={() => navigate("/about")}
                >
                    View More Stories <span className="cta-arrow-icon">→</span>
                </button>
            </div>
        </section>
    );
}