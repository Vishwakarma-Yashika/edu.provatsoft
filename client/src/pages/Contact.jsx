import React from 'react';
import '../styles/Contact.css';
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Contact = () => {
    const contactMethods = [
        {
            id: 1,
            type: 'phone',
            icon: '📞',
            title: 'Phone Support',
            desc: 'Available Mon-Fri, 9am-6pm',
            value: '+8801344250361',
            link: 'tel:+8801344250361',
            isFeatured: false,
        },
        {
            id: 2,
            type: 'whatsapp',
            icon: '💬',
            title: 'WhatsApp Support',
            desc: 'Primary Channel - Instant Response',
            value: '+91 8910001280',
            link: 'https://wa.me/918910001280',
            isFeatured: true,
        },
        {
            id: 3,
            type: 'email',
            icon: '✉️',
            title: 'Email',
            desc: 'Send us your inquiries anytime',
            value: 'edu.provatsoft@gmail.com',
            link: 'mailto:edu.provatsoft@gmail.com',
            isFeatured: false,
        },
        {
            id: 4,
            type: 'address',
            icon: '📍',
            title: 'Office Address',
            desc: 'Visit Our Office',
            value:
                'Roy Bhavan, 916/2, Bowbazar, Noapara-7460, Abhaynagar, Jessore, Khulna, Bangladesh',
            link: null,
            isFeatured: false,
        },
    ];

    const features = [
        {
            id: 1,
            icon: '🎓',
            title: 'University Admissions',
            desc: 'Guidance on selecting the right global universities and courses tailored to your goals.',
        },
        {
            id: 2,
            icon: '🧭',
            title: 'Career Counseling',
            desc: 'Expert advice on career paths and academic planning to ensure long-term success.',
        },
        {
            id: 3,
            icon: '💵',
            title: 'Scholarship Assistance',
            desc: 'Help with identifying and applying for financial aid and global scholarships.',
        },
        {
            id: 4,
            icon: '🛡️',
            title: 'Visa & Documentation',
            desc: 'Support with the international visa process and rigorous document verification.',
        },
    ];

    return (
        <>
            <Navbar />
            <div className="contact-page-container">
                <div className="contact-bg-overlay" />

                <header className="contact-hero">
                    <h1 className="contact-title">Get In Touch</h1>

                    <p className="contact-subtitle">
                        We're here to answer your questions and guide you through
                        your academic journey. Our dedicated support team is ready
                        to assist you at every step.
                    </p>
                </header>

                <section className="contact-grid">
                    {contactMethods.map((method) => (
                        <div
                            key={method.id}
                            className={`contact-card ${method.isFeatured ? 'featured-card' : ''
                                }`}
                        >
                            <div className="card-icon-wrapper">
                                <span className="card-icon">
                                    {method.icon}
                                </span>
                            </div>

                            <h3 className="card-title">
                                {method.title}
                            </h3>

                            <p className="card-desc">
                                {method.desc}
                            </p>

                            {method.link ? (
                                <a
                                    href={method.link}
                                    target={
                                        method.link.startsWith('http')
                                            ? '_blank'
                                            : '_self'
                                    }
                                    rel="noreferrer"
                                    className="card-action-link"
                                >
                                    {method.isFeatured ? (
                                        <button className="whatsapp-btn">
                                            {method.value}
                                        </button>
                                    ) : (
                                        <span className="text-link">
                                            {method.value}
                                        </span>
                                    )}
                                </a>
                            ) : (
                                <span className="static-value">
                                    {method.value}
                                </span>
                            )}
                        </div>
                    ))}
                </section>

                <section className="why-us-section">
                    <h2 className="section-title">
                        Why Contact Us?
                    </h2>

                    <p className="section-subtitle">
                        Our expert advisors are here to provide comprehensive
                        support throughout your international education journey.
                    </p>

                    <div className="features-grid">
                        {features.map((feat) => (
                            <div
                                key={feat.id}
                                className="feature-card"
                            >
                                <div className="feature-icon-box">
                                    <span className="feature-icon">
                                        {feat.icon}
                                    </span>
                                </div>

                                <h4 className="feature-card-title">
                                    {feat.title}
                                </h4>

                                <p className="feature-card-desc">
                                    {feat.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                <footer className="contact-footer-info">
                    <hr className="divider-line" />

                    <div className="footer-content">
                        <h3 className="footer-headline">
                            Global Reach, Local Support
                        </h3>

                        <p className="footer-para">
                            Our platform connects students with universities
                            worldwide. No matter where you are, our support
                            infrastructure ensures you never have to navigate the
                            complex world of admissions alone.
                        </p>
                    </div>
                </footer>
            </div>

            <Footer />
        </>
    );
};

export default Contact;