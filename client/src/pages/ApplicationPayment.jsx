import { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

export default function ApplicationPayment() {
    const { applicationId } = useParams();
    const location = useLocation();
    const navigate = useNavigate();

    const selectedCourse = location.state?.selectedCourse || "Not Selected";
    const profile = location.state?.profile || {};

    const displayAmount = "₹12,500.00";
    const [selectedMethod, setSelectedMethod] = useState("upi");
    const [isProcessing, setIsProcessing] = useState(false);

    const handleMockPayment = () => {
        setIsProcessing(true);

        // Simulate network delay for a real, premium app experience
        setTimeout(() => {
            setIsProcessing(false);

            // Navigate directly to your existing confirmation page setup
            navigate(`/student/application/${applicationId}/confirmation`, {
                state: {
                    selectedCourse,
                    profile,
                    paymentSuccess: true,
                    paymentId: "pay_MOCK_" + Math.random().toString(36).substring(2, 11).toUpperCase()
                }
            });
        }, 1200);
    };

    return (
        <div style={styles.pageBackground}>
            {/* Main Premium Split Layout Container */}
            <main style={styles.mainContainer}>

                {/* Left Pane: Application Summary */}
                <section style={styles.leftPane}>
                    <div>
                        <h2 style={styles.sectionTitle}>Application Summary</h2>
                        <p style={styles.sectionSubtitle}>Review your details before proceeding.</p>

                        <div style={styles.infoGroup}>
                            <label style={styles.infoLabel}>STUDENT NAME</label>
                            <div style={styles.infoValue}>{profile.firstName || "-"} {profile.lastName || "-"}</div>
                        </div>

                        <div style={styles.infoGroup}>
                            <label style={styles.infoLabel}>COURSE</label>
                            <div style={styles.infoValue}>{selectedCourse}</div>
                        </div>

                        <div style={styles.infoGroup}>
                            <label style={styles.infoLabel}>UNIVERSITY</label>
                            <div style={styles.infoValue}>{profile.university || "Sharda University"}</div>
                        </div>

                        <div style={styles.infoGroup}>
                            <label style={styles.infoLabel}>APPLICATION ID</label>
                            <div style={styles.badge}>{applicationId || "ADM-2026-9921"}</div>
                        </div>
                    </div>

                    <div style={styles.priceContainer}>
                        <div style={styles.priceLabel}>Processing Fee</div>
                        <div style={styles.priceValue}>{displayAmount}</div>
                    </div>
                </section>

                {/* Right Pane: Payment Options & Trigger */}
                <section style={styles.rightPane}>
                    <h2 style={styles.paymentMethodTitle}>Payment Method</h2>

                    {/* UPI Option Card */}
                    <div
                        style={{ ...styles.methodCard, borderColor: selectedMethod === "upi" ? "#355E6D" : "#E2E8F0" }}
                        onClick={() => setSelectedMethod("upi")}
                    >
                        <input type="radio" checked={selectedMethod === "upi"} onChange={() => setSelectedMethod("upi")} style={styles.radio} />
                        <div style={styles.methodDetails}>
                            <div style={styles.methodName}>UPI (PhonePe, GPay, Paytm)</div>
                            <div style={styles.iconRow}>
                                <div style={styles.mockIcon}></div>
                                <div style={styles.mockIcon}></div>
                            </div>
                        </div>
                    </div>

                    {/* Cards Option Card */}
                    <div
                        style={{ ...styles.methodCard, borderColor: selectedMethod === "card" ? "#355E6D" : "#E2E8F0" }}
                        onClick={() => setSelectedMethod("card")}
                    >
                        <input type="radio" checked={selectedMethod === "card"} onChange={() => setSelectedMethod("card")} style={styles.radio} />
                        <div style={styles.methodDetails}>
                            <div style={styles.methodName}>Credit / Debit Card</div>
                        </div>
                    </div>

                    {/* Net Banking Option Card */}
                    <div
                        style={{ ...styles.methodCard, borderColor: selectedMethod === "netbanking" ? "#355E6D" : "#E2E8F0" }}
                        onClick={() => setSelectedMethod("netbanking")}
                    >
                        <input type="radio" checked={selectedMethod === "netbanking"} onChange={() => setSelectedMethod("netbanking")} style={styles.radio} />
                        <div style={styles.methodDetails}>
                            <div style={styles.methodName}>Net Banking</div>
                        </div>
                    </div>

                    {/* Action Execution Button */}
                    <button
                        style={{ ...styles.payBtn, backgroundColor: isProcessing ? "#527E8E" : "#355E6D" }}
                        onClick={handleMockPayment}
                        disabled={isProcessing}
                    >
                        {isProcessing ? "Processing Security Validation..." : `Pay Now ${displayAmount}  →`}
                    </button>

                    <div style={styles.secureNotice}>
                        🔒 Secure 256-bit SSL Encrypted Payment
                    </div>
                </section>
            </main>
        </div>
    );
}

const styles = {
    pageBackground: {
        backgroundColor: "#F8FAFC",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Inter', sans-serif",
        color: "#1E293B",
        padding: "20px"
    },
    mainContainer: {
        display: "flex",
        maxWidth: "1100px",
        width: "100%",
        backgroundColor: "#FFFFFF",
        borderRadius: "16px",
        boxShadow: "0 4px 24px rgba(0, 0, 0, 0.04)",
        overflow: "hidden"
    },
    leftPane: {
        width: "45%",
        backgroundColor: "#F3F7F9",
        padding: "40px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        borderRight: "1px solid #E2E8F0"
    },
    rightPane: {
        width: "55%",
        padding: "40px",
        display: "flex",
        flexDirection: "column"
    },
    sectionTitle: {
        fontSize: "24px",
        fontWeight: "600",
        color: "#2C4E5B",
        marginBottom: "6px"
    },
    sectionSubtitle: {
        fontSize: "14px",
        color: "#64748B",
        marginBottom: "30px"
    },
    infoGroup: {
        marginBottom: "24px"
    },
    infoLabel: {
        fontSize: "11px",
        fontWeight: "600",
        color: "#94A3B8",
        letterSpacing: "0.5px"
    },
    infoValue: {
        fontSize: "16px",
        fontWeight: "600",
        color: "#0F172A",
        marginTop: "4px"
    },
    badge: {
        display: "inline-block",
        padding: "6px 14px",
        backgroundColor: "#FFFFFF",
        border: "1px solid #E2E8F0",
        borderRadius: "20px",
        fontSize: "13px",
        fontWeight: "600",
        color: "#475569",
        marginTop: "6px"
    },
    priceContainer: {
        borderTop: "1px solid #E2E8F0",
        paddingTop: "20px",
        marginTop: "40px"
    },
    priceLabel: {
        fontSize: "13px",
        color: "#64748B"
    },
    priceValue: {
        fontSize: "32px",
        fontWeight: "700",
        color: "#2C4E5B",
        marginTop: "4px"
    },
    paymentMethodTitle: {
        fontSize: "20px",
        fontWeight: "600",
        color: "#0F172A",
        marginBottom: "24px"
    },
    methodCard: {
        display: "flex",
        alignItems: "flex-start",
        padding: "18px",
        border: "1px solid #E2E8F0",
        borderRadius: "12px",
        marginBottom: "16px",
        cursor: "pointer",
        transition: "border-color 0.2s ease"
    },
    radio: {
        marginTop: "4px",
        marginRight: "14px",
        accentColor: "#355E6D"
    },
    methodDetails: {
        flexGrow: 1
    },
    methodName: {
        fontSize: "14px",
        fontWeight: "500",
        color: "#1E293B"
    },
    iconRow: {
        display: "flex",
        gap: "8px",
        marginTop: "10px"
    },
    mockIcon: {
        width: "40px",
        height: "24px",
        backgroundColor: "#F1F5F9",
        borderRadius: "4px",
        border: "1px solid #E2E8F0"
    },
    payBtn: {
        color: "#FFFFFF",
        border: "none",
        borderRadius: "10px",
        padding: "16px",
        fontSize: "16px",
        fontWeight: "600",
        cursor: "pointer",
        marginTop: "24px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        transition: "background-color 0.2s ease"
    },
    secureNotice: {
        backgroundColor: "#EEF2F6",
        borderRadius: "8px",
        padding: "10px",
        textAlign: "center",
        fontSize: "12px",
        color: "#64748B",
        marginTop: "14px",
        fontWeight: "500"
    }
};