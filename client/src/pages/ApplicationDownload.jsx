import { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

export default function ApplicationDownload() {
    const { applicationId } = useParams();
    const location = useLocation();
    const navigate = useNavigate();

    const profile = location.state?.profile || { firstName: "Alex", lastName: "Rivers" };
    const selectedCourse = location.state?.selectedCourse || "BSc Computer Science & AI";

    // Dynamic state control to show the top confirmation banner on download click
    const [showBanner, setShowBanner] = useState(false);

    const goToHome = () => {
        navigate("/student/home");
    };

    const downloadPDF = () => {
        setShowBanner(true);
        // Add your file download logic here if needed
    };

    return (
        <div style={styles.page}>

            {/* Top Conditional Banner Notification */}
            {showBanner && (
                <div style={styles.alertBanner}>
                    <span style={styles.bannerCheckIcon}>✓</span>
                    <span>Your application document has been successfully generated.</span>
                </div>
            )}

            {/* Main Application Ready Form Content Card */}
            <div style={styles.card}>

                {/* Decorative Premium Paper Ribbon Element */}
                <div style={styles.ribbonDecoration}></div>

                <h1 style={styles.title}>Application Ready</h1>
                <p style={styles.subtitle}>Your admission application is finalized and available for download.</p>

                {/* Grid Fields Data Block */}
                <div style={styles.detailsBox}>
                    <div style={styles.dataRow}>
                        <span style={styles.label}>APPLICATION ID</span>
                        <span style={styles.valueStrong}>{applicationId || "ADM-2026-9921"}</span>
                    </div>

                    <div style={styles.dataRow}>
                        <span style={styles.label}>STUDENT NAME</span>
                        <span style={styles.value}>{profile.firstName} {profile.lastName}</span>
                    </div>

                    <div style={styles.dataRow}>
                        <span style={styles.label}>COURSE</span>
                        <span style={styles.value}>{selectedCourse}</span>
                    </div>
                </div>

                {/* Premium Dark Teal Action Button */}
                <button style={styles.downloadBtn} onClick={downloadPDF}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginRight: '8px' }}>
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v4M7 10l5 5 5-5M12 15V3" />
                    </svg>
                    Download Application PDF
                </button>

                {/* Elegant Text-Based Return Action */}
                <button style={styles.homeLinkBtn} onClick={goToHome}>
                    Go to Student Home →
                </button>

                {/* Footer Security Advisory Card Notice */}
                <div style={styles.securityNotice}>
                    <span style={{ marginRight: '6px' }}>🔒</span>
                    This document is digitally signed and encrypted. For verification purposes, please use the QR code found on the second page of the PDF.
                </div>

            </div>

            {/* Bottom Support Callout Text */}
            <div style={styles.supportCallout}>
                Having trouble downloading? <span style={styles.supportLink}>Contact Admissions Support</span>
            </div>
        </div>
    );
}

const styles = {
    page: {
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#EBF2F2", // Premium soft light teal environment background matching image variables
        fontFamily: "'Inter', sans-serif",
        color: "#1E293B",
        padding: "40px 20px"
    },
    alertBanner: {
        display: "flex",
        alignItems: "center",
        gap: "10px",
        backgroundColor: "#EBF5FA",
        border: "1px solid #CCE3F1",
        borderRadius: "8px",
        padding: "12px 24px",
        maxWidth: "580px",
        width: "100%",
        fontSize: "13px",
        fontWeight: "500",
        color: "#2B5B75",
        boxShadow: "0 2px 10px rgba(0,0,0,0.02)",
        marginBottom: "24px",
        animation: "slideDown 0.3s ease-out"
    },
    bannerCheckIcon: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "18px",
        height: "18px",
        borderRadius: "50%",
        border: "1px solid #2B5B75",
        fontSize: "11px",
        fontWeight: "bold"
    },
    card: {
        position: "relative",
        background: "#FFFFFF",
        padding: "50px 45px",
        borderRadius: "16px",
        boxShadow: "0 15px 45px rgba(44, 78, 91, 0.05)",
        width: "100%",
        maxWidth: "580px",
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        border: "1px solid rgba(218, 230, 230, 0.6)"
    },
    ribbonDecoration: {
        width: "60px",
        height: "75px",
        background: "linear-gradient(180deg, #D4E3E5 0%, rgba(212,227,229,0) 100%)",
        position: "absolute",
        top: "0",
        opacity: 0.7
    },
    title: {
        fontSize: "28px",
        fontWeight: "700",
        color: "#2C4E5B", // High fidelity primary slate teal identity header
        margin: "24px 0 6px 0",
        letterSpacing: "-0.5px"
    },
    subtitle: {
        fontSize: "14px",
        color: "#64748B",
        margin: "0 0 35px 0",
        lineHeight: "1.5"
    },
    detailsBox: {
        width: "100%",
        backgroundColor: "#F4FAFA", // Off-tint light card texture pane
        border: "1px solid #E3EFF0",
        borderRadius: "8px",
        padding: "6px 24px",
        marginBottom: "30px"
    },
    dataRow: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "16px 0",
        borderBottom: "1px solid #E6F0F0",
        fontSize: "13px"
    },
    label: {
        color: "#7E9396",
        fontWeight: "600",
        letterSpacing: "0.3px"
    },
    value: {
        color: "#2C3E50",
        fontWeight: "600"
    },
    valueStrong: {
        color: "#0F172A",
        fontWeight: "700"
    },
    downloadBtn: {
        width: "100%",
        backgroundColor: "#355E6D", // Matching deep teal primary signature from standard UI
        color: "#FFFFFF",
        border: "none",
        borderRadius: "10px",
        padding: "16px 0",
        fontSize: "15px",
        fontWeight: "600",
        cursor: "pointer",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        boxShadow: "0 4px 12px rgba(53, 94, 109, 0.15)",
        transition: "background-color 0.2s ease",
        marginBottom: "20px"
    },
    homeLinkBtn: {
        background: "none",
        border: "none",
        color: "#355E6D",
        fontSize: "14px",
        fontWeight: "600",
        cursor: "pointer",
        marginBottom: "35px",
        transition: "opacity 0.2s"
    },
    securityNotice: {
        borderTop: "1px dashed #D4E2E3",
        paddingTop: "20px",
        fontSize: "11px",
        color: "#7E9296",
        lineHeight: "1.6",
        textAlign: "left"
    },
    supportCallout: {
        marginTop: "24px",
        fontSize: "13px",
        color: "#64748B"
    },
    supportLink: {
        color: "#355E6D",
        fontWeight: "500",
        cursor: "pointer",
        textDecoration: "underline"
    }
};