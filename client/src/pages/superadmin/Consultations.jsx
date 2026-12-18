import React, { useState } from "react";

export default function ConsultationRequests() {
    // --- SAMPLE DATA WITH DETAILED ATTRIBUTES FROM THE DESIGN ---
    const [consultations, setConsultations] = useState([
        {
            id: "01",
            name: "Alexander J. Richardson",
            email: "a.richardson@example.com",
            phone: "+44 7700 900077",
            fieldOfStudy: "MSc Artificial Intelligence",
            educationalBackground: "Bachelor's in Computer Science, GPA 3.8/4.0",
            query: '"I need guidance on the visa application process and scholarship eligibility for my Artificial Intelligence program."',
            status: "New"
        },
        {
            id: "02",
            name: "Sophia Chen",
            email: "sophia.chen88@gmail.com",
            phone: "+65 8123 4567",
            fieldOfStudy: "MBA Strategic Management",
            educationalBackground: "5 Years Experience in Marketing Finance",
            query: '"Looking for career counselling and internship opportunities in the marketing sector while completing my MBA."',
            status: "Scheduled"
        },
        {
            id: "03",
            name: "Liam O'Connell",
            email: "liam.oc@outlook.ie",
            phone: "+353 1 234 5678",
            fieldOfStudy: "BA International Relations",
            educationalBackground: "International Baccalaureate (39 Points)",
            query: '"Seeking assistance with university admission documentation and graduation requirements for international students."',
            status: "Closed"
        },
        {
            id: "04",
            name: "Fatima Al-Sayed",
            email: "f.alsayed@edu.qa",
            phone: "+974 4455 6677",
            fieldOfStudy: "Medicine & Health Sciences",
            educationalBackground: "High School Senior, Biology Focus",
            query: '"Inquiring about job placement support and postgraduate work permits after completing my medical studies."',
            status: "New"
        }
    ]);

    // --- STATE HANDLER FOR DYNAMIC DROPDOWN MODIFICATIONS ---
    const handleStatusUpdate = (id, updatedStatus) => {
        setConsultations(prevData =>
            prevData.map(item => (item.id === id ? { ...item, status: updatedStatus } : item))
        );
    };

    // --- DYNAMIC BADGE COLORS MATCHING SYSTEM THEME ---
    const getDropdownStyle = (status) => {
        const baseStyle = {
            padding: "5px 12px",
            borderRadius: "6px",
            fontSize: "12px",
            fontWeight: "700",
            border: "none",
            outline: "none",
            cursor: "pointer",
            letterSpacing: "0.5px",
            textTransform: "uppercase",
            transition: "all 0.2s ease",
            appearance: "none",
            WebkitAppearance: "none",
            textAlign: "center"
        };

        switch (status) {
            case "New":
                return { ...baseStyle, backgroundColor: "#E6F4F1", color: "#112D32" };
            case "Scheduled":
                return { ...baseStyle, backgroundColor: "#FFF4E6", color: "#B27D12" };
            case "Closed":
                return { ...baseStyle, backgroundColor: "#F0F3F3", color: "#7A8282" };
            default:
                return baseStyle;
        }
    };

    return (
        <div style={styles.container}>
            {/* SCREEN MAIN BANNER SECTION */}
            <div style={styles.header}>
                <h1 style={styles.title}>Consultation Requests</h1>
                <p style={styles.subtitle}>
                    Manage and review student advisory bookings. All academic consultation requests are listed below for counselor assignment and follow-up.
                </p>
            </div>

            {/* CARDS LIST CONTAINER */}
            <div style={styles.cardsStack}>
                {consultations.map((item) => (
                    <div key={item.id} style={styles.card}>

                        {/* TOP TRACKING PROFILE PORTION */}
                        <div style={styles.cardHeader}>
                            {/* Sequence Numbering Style */}
                            <div style={styles.numberIndex}>{item.id}</div>

                            {/* Full Info Metadata Grid */}
                            <div style={styles.metaGrid}>
                                <div>
                                    <div style={styles.metaLabel}>FULL NAME</div>
                                    <div style={styles.metaValueHighlight}>{item.name}</div>
                                </div>
                                <div>
                                    <div style={styles.metaLabel}>EMAIL ADDRESS</div>
                                    <div style={styles.metaValueNormal}>{item.email}</div>
                                </div>
                                <div>
                                    <div style={styles.metaLabel}>PHONE / WHATSAPP</div>
                                    <div style={styles.metaValueNormal}>{item.phone}</div>
                                </div>
                            </div>

                            {/* SELECTOR INTERACTION ELEMENT */}
                            <div style={styles.dropdownWrapper}>
                                <select
                                    value={item.status}
                                    onChange={(e) => handleStatusUpdate(item.id, e.target.value)}
                                    style={getDropdownStyle(item.status)}
                                >
                                    <option value="New">New</option>
                                    <option value="Scheduled">Scheduled</option>
                                    <option value="Closed">Closed</option>
                                </select>
                                <span style={styles.dropdownArrow}>▼</span>
                            </div>
                        </div>

                        {/* MIDDLE SPECIFICATION SEGMENT */}
                        <div style={styles.cardBodyGrid}>
                            <div>
                                <div style={styles.metaLabel}>FIELD OF STUDY</div>
                                <div style={styles.metaValueHighlight}>{item.fieldOfStudy}</div>
                            </div>
                            <div>
                                <div style={styles.metaLabel}>EDUCATIONAL BACKGROUND</div>
                                <div style={{ ...styles.metaValueNormal, lineHeight: "1.5" }}>
                                    {item.educationalBackground}
                                </div>
                            </div>
                        </div>

                        {/* LINE SEPARATOR */}
                        <hr style={styles.divider} />

                        {/* BOTTOM DETAILED QUERY SECTION */}
                        <div style={styles.cardFooter}>
                            <div style={styles.metaLabel}>OPTIONAL QUERY</div>
                            <div style={styles.queryBlockText}>{item.query}</div>
                        </div>

                    </div>
                ))}
            </div>
        </div>
    );
}

// --- INLINE CSS ARCHITECTURE MATCHING image_691600.jpg ---
const styles = {
    container: {
        padding: "40px 32px",
        background: "#F8FAFA",
        minHeight: "100vh",
        fontFamily: "'Inter', sans-serif"
    },
    header: {
        marginBottom: "36px",
        maxWidth: "800px"
    },
    title: {
        fontSize: "28px",
        fontWeight: "700",
        color: "#2E4E53", // Deep Slate Teal Tone
        margin: "0 0 10px 0",
        letterSpacing: "-0.5px"
    },
    subtitle: {
        fontSize: "13px",
        color: "#7A8282",
        lineHeight: "1.6",
        margin: 0
    },
    cardsStack: {
        display: "flex",
        flexDirection: "column",
        gap: "24px",
        maxWidth: "1000px"
    },
    card: {
        background: "#ffffff",
        borderRadius: "12px",
        border: "1px solid #EBF0F0",
        padding: "28px 32px",
        boxShadow: "0 4px 12px rgba(46, 78, 83, 0.02)",
        position: "relative"
    },
    cardHeader: {
        display: "flex",
        alignItems: "flex-start",
        gap: "28px",
        marginBottom: "24px"
    },
    numberIndex: {
        fontSize: "24px",
        fontWeight: "700",
        color: "#E2E8E8", // Subtle styled placeholder layout color
        userSelect: "none",
        lineHeight: "1",
        paddingTop: "2px"
    },
    metaGrid: {
        flex: 1,
        display: "grid",
        gridTemplateColumns: "1.2fr 1.3fr 1fr",
        gap: "16px"
    },
    metaLabel: {
        fontSize: "11px",
        fontWeight: "600",
        color: "#A3ABAB",
        letterSpacing: "0.8px",
        marginBottom: "6px",
        textTransform: "uppercase"
    },
    metaValueHighlight: {
        fontSize: "14px",
        fontWeight: "700",
        color: "#112D32"
    },
    metaValueNormal: {
        fontSize: "13px",
        fontWeight: "500",
        color: "#4F5656"
    },
    dropdownWrapper: {
        position: "relative",
        display: "inline-block"
    },
    dropdownArrow: {
        position: "absolute",
        right: "8px",
        top: "50%",
        transform: "translateY(-50%) scale(0.6)",
        color: "inherit",
        pointerEvents: "none",
        opacity: 0.6
    },
    cardBodyGrid: {
        display: "grid",
        gridTemplateColumns: "1.2fr 2.3fr",
        gap: "16px",
        marginLeft: "58px", // Clean align shift bypassing index sequence width
        marginBottom: "20px"
    },
    divider: {
        border: "none",
        borderTop: "1px dashed #EBF0F0",
        margin: "0 0 20px 58px"
    },
    cardFooter: {
        marginLeft: "58px"
    },
    queryBlockText: {
        fontSize: "13px",
        fontStyle: "italic",
        color: "#616969",
        lineHeight: "1.6"
    }
};