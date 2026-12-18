import { useEffect } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

export default function ApplicationConfirmation() {
    const { applicationId } = useParams();
    const location = useLocation();
    const navigate = useNavigate();

    const selectedCourse = location.state?.selectedCourse || "BSc Computer Science & AI";
    const profile = location.state?.profile || { firstName: "Alex", lastName: "Rivers" };

    useEffect(() => {
        const timer = setTimeout(() => {
            navigate(`/student/application/${applicationId}/download`, {
                state: { selectedCourse, profile }
            });
        }, 2500); // 2.5 sec delay

        return () => clearTimeout(timer);
    }, [applicationId, navigate, profile, selectedCourse]);

    return (
        <div style={styles.page}>
            {/* Background ambient bubble blobs */}
            <div style={styles.topLeftBlob}></div>
            <div style={styles.bottomRightBlob}></div>

            {/* Premium Center-Aligned Modal Card */}
            <div style={styles.card}>

                {/* Mint Success Check Icon Circle */}
                <div style={styles.tickWrapper}>
                    <div style={styles.tick}>
                        <svg width="28" height="20" viewBox="0 0 24 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M2 9.5L8.5 16L22 2" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>
                </div>

                <h1 style={styles.title}>Thank you!</h1>
                <p style={styles.subtitle}>Application Submitted Successfully</p>

                {/* Structured Metadata Row Grid Blocks */}
                <div style={styles.detailsTable}>
                    <div style={styles.detailRow}>
                        <span style={styles.label}>Course</span>
                        <span style={styles.value}>{selectedCourse}</span>
                    </div>
                    <div style={styles.detailRow}>
                        <span style={styles.label}>Application ID</span>
                        <span style={styles.valueAlt}>{applicationId || "ADM-2026-9921"}</span>
                    </div>
                    <div style={styles.detailRow}>
                        <span style={styles.label}>Student</span>
                        <span style={styles.value}>{profile.firstName} {profile.lastName}</span>
                    </div>
                </div>

                {/* Dynamic Redirect Text Indicator */}
                <div style={styles.loaderText}>
                    Redirecting to download page...
                </div>

            </div>
        </div>
    );
}

const styles = {
    page: {
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#FFFFFF",
        fontFamily: "'Inter', sans-serif",
        overflow: "hidden"
    },
    // Top-left soft mint glow from image_d58cc3.jpg
    topLeftBlob: {
        position: "absolute",
        top: "-10%",
        left: "-10%",
        width: "50vw",
        height: "50vh",
        background: "radial-gradient(circle, rgba(167,243,208,0.45) 0%, rgba(255,255,255,0) 70%)",
        filter: "blur(40px)",
        zIndex: 1
    },
    // Swapped out the old orange color for a premium deep/dark teal ambient glowing corner bubble
    bottomRightBlob: {
        position: "absolute",
        bottom: "-15%",
        right: "-10%",
        width: "55vw",
        height: "55vh",
        background: "radial-gradient(circle, rgba(44,78,91,0.2) 0%, rgba(255,255,255,0) 75%)",
        filter: "blur(50px)",
        zIndex: 1
    },
    card: {
        position: "relative",
        zIndex: 10,
        textAlign: "center",
        background: "#FFFFFF",
        padding: "45px 40px",
        borderRadius: "24px",
        boxShadow: "0 10px 40px rgba(0, 0, 0, 0.05), 0 1px 3px rgba(0, 0, 0, 0.01)",
        width: "100%",
        maxWidth: "420px",
        border: "1px solid rgba(226, 232, 240, 0.8)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center"
    },
    tickWrapper: {
        marginBottom: "24px"
    },
    tick: {
        width: "64px",
        height: "64px",
        borderRadius: "50%",
        background: "#52C41A", // Vibrant, high-end celebratory mint/green accent
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
    },
    title: {
        fontSize: "26px",
        fontWeight: "700",
        color: "#1E293B",
        margin: "0 0 4px 0",
        letterSpacing: "-0.5px"
    },
    subtitle: {
        fontSize: "14px",
        color: "#64748B",
        margin: "0 0 32px 0",
        fontWeight: "400"
    },
    detailsTable: {
        width: "100%",
        borderTop: "1px solid #F1F5F9",
        paddingTop: "12px",
        marginBottom: "32px"
    },
    detailRow: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "12px 0",
        fontSize: "13px"
    },
    label: {
        color: "#94A3B8",
        fontWeight: "500"
    },
    value: {
        color: "#334155",
        fontWeight: "600"
    },
    valueAlt: {
        color: "#0F172A",
        fontWeight: "700"
    },
    loaderText: {
        fontSize: "12px",
        color: "#94A3B8",
        fontWeight: "500",
        letterSpacing: "0.2px"
    }
};