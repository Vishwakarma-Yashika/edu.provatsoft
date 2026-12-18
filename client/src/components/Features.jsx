import "../styles/features.css";
// Importing professional, high-quality icons
import {
    FaUserTie,
    FaBriefcase,
    FaGlobe,
    FaHandshake,
    FaLaptopCode,
    FaBullseye,
    FaGraduationCap,
    FaPassport,
    FaComments
} from "react-icons/fa6";

function Features() {
    // Array mapped with the installed React Icon components
    const featureData = [
        {
            icon: FaUserTie,
            title: "Career Guidance",
            description: "Discover strengths and choose the right academic path.",
        },
        {
            icon: FaBriefcase,
            title: "University Admissions",
            description: "Complete support from selection to application process.",
        },
        {
            icon: FaGlobe,
            title: "Global Opportunities",
            description: "Access international universities and programs worldwide.",
        },
        {
            icon: FaHandshake,
            title: "Internship Support",
            description: "Gain real-world exposure after admission.",
        },
        {
            icon: FaLaptopCode,
            title: "Project Development",
            description: "Build IT projects and strong professional portfolios.",
        },
        {
            icon: FaBullseye,
            title: "Future Readiness",
            description: "Career mentorship, interviews, and long-term growth support.",
        },
        {
            icon: FaGraduationCap,
            title: "Scholarship Guidance",
            description: "Get expert guidance on finding and applying for national and international scholarships to reduce your study costs",
        },
        {
            icon: FaPassport,
            title: "Visa Assistance",
            description: "End-to-end visa support including documentation, interview preparation, and application guidance for studying abroad",
        },
        {
            icon: FaComments,
            title: "Personalized Counselling",
            description: "One-on-one expert guidance to choose the right course and university",
        },
    ];

    return (
        <section className="features-section">
            <div className="features-heading">
                <h2>
                    Why Students Start Their Journey with <span>Edu.ProvatSoft</span>
                </h2>
                <p>
                    We guide students beyond admissions — from clarity to careers, and from
                    learning to real-world success.
                </p>
            </div>

            <div className="features-grid">
                {featureData.map((feature, index) => {
                    // Alternates backgrounds: Even indexes = Dark Teal, Odd indexes = Pewter Blue
                    const isDarkCard = index % 2 === 0;
                    const cardClass = isDarkCard
                        ? "feature-card feature-card--dark"
                        : "feature-card feature-card--light";

                    const IconComponent = feature.icon;

                    return (
                        <div key={index} className={cardClass}>
                            <div className="feature-card__icon-wrapper">
                                {/* Dynamically rendering the icon component with a responsive size */}
                                <IconComponent size={38} />
                            </div>
                            <h3>{feature.title}</h3>
                            <p>{feature.description}</p>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}

export default Features;