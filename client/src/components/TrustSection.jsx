import "../styles/trustSection.css";

import sharda from "../assets/sharda.png";
import niu from "../assets/NIU.png";
import chandigarh from "../assets/chandigarh.jpg";
import brainware from "../assets/brainware.jpg";

import tapu from "../assets/tapu.jpeg";
import jyo from "../assets/jyo.jpeg";
import soumik from "../assets/soumik.jpeg";
import Oyshee from "../assets/Oyshee.png";

function TrustSection() {
    const testimonials = [
        {
            id: 1,
            image: tapu,
            name: "Tapu Mondal",
            course: "B.Tech CSE",
            university: "Sharda University",
            admissionYear: "2025",
            review:
                "ProvatSoft didn't just help me to get into a university - they helped me step into my future. At Sharda University.I'm not just a student... I'm a building the foundation of a global tech career."
        },
        {
            id: 2,
            image: jyo,
            name: "Shuvrajoti Golder",
            course: "B.Tech CSE",
            university: "Sharda University",
            admissionYear: "2025",
            review:
                "Thanks to ProvatSoft Education Wing, my dream of becoming an engineer is finally coming true! With their full support, I got admitted to one of India’s top universities."
        },
        {
            id: 3,
            image: soumik,
            name: "Soumik Biswas",
            course: "B.Tech CSE",
            university: "Sharda University",
            admissionYear: "2024",
            review:
                "Choosing the right university changed my future. ProvatSoft guided me through the admission process, helping me secure admission to Sharda University and pursue my passion."
        },
        {
            id: 4,
            image: Oyshee,
            name: "Oyshee Mondal",
            course: "B.sc MicroBiology",
            university: "Sharda University",
            admissionYear: "2025",
            review:
                "Studying Microbiology has always been my dream. Thanks to ProvatSoft, I secured admission to Sharda University, where I began my academic journey with confidence."

        }
    ];

    return (
        <section className="trust-section">

            {/* HEADER */}
            <div className="trust-header">
                <h2>Your Journey to Top Universities Starts Here</h2>
                <p>Real stories. Real admissions. Real transformations.</p>
            </div>

            {/* NEW STUDENT SUCCESS CARDS */}
            <div className="premium-testimonial-grid-matrix">
                {testimonials.map((student) => (
                    <div
                        key={student.id}
                        className="premium-success-showcase-card"
                    >


                        <div className="showcase-student-avatar-canvas">
                            <div className="avatar-image-inner-boundary">
                                <img
                                    src={student.image}
                                    alt={student.name}
                                />
                            </div>
                        </div>

                        <div className="showcase-student-identity-block">
                            <h3>{student.name}</h3>

                            <p className="student-program-route-string">
                                {student.course}
                            </p>

                            <span className="university-highlight-bold">
                                {student.university}
                            </span>
                        </div>

                        <div className="showcase-student-testimonial-quote-bubble">
                            <span className="quote-vector-glyph-mark">"</span>

                            <p>{student.review}</p>
                        </div>

                        <div className="showcase-card-intake-timeline-footer">
                            <span className="intake-year-badge-pill">
                                Intake {student.admissionYear}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            {/* STATS TEXT */}
            <div className="stats-text">
                In 2025, <span>37+ students</span> achieved admissions in India —
                including <span>17+ at Sharda University</span>,
                <span>7+ at NIU</span>,
                <span>5+ at Chandigarh University</span>,
                and others across top institutions like Brainware University.
            </div>

            {/* LOGO MARQUEE - UNCHANGED */}
            <div className="logo-marquee">
                <div className="logo-track">

                    <img src={sharda} alt="Sharda University" />
                    <img src={niu} alt="NIU" />
                    <img src={chandigarh} alt="Chandigarh University" />
                    <img
                        className="brainware"
                        src={brainware}
                        alt="Brainware University"
                    />

                    {/* duplicate loop */}
                    <img src={sharda} alt="Sharda University" />
                    <img src={niu} alt="NIU" />
                    <img src={chandigarh} alt="Chandigarh University" />
                    <img
                        className="brainware"
                        src={brainware}
                        alt="Brainware University"
                    />

                </div>
            </div>

        </section>
    );
}

export default TrustSection;