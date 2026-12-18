import React, { useState } from "react";
import profileImg from "../../assets/profile.jpeg"; // ✅ MAINTAINED IMPORT
import axios from "axios";

export default function SystemControlCenter() {
    // --- CREATE ADMIN FORM STATE ---
    const [createForm, setCreateForm] = useState({
        fullName: "",
        email: "",
        tempPassword: ""
    });

    // --- DYNAMIC ADMINS DATA LIST STATE ---
    const [adminsList, setAdminsList] = useState([
        { id: 1, name: "Jonathan Doe", email: "jonathan@domain.com", date: "Jan 12, 2024", status: "ACTIVE" },
        { id: 2, name: "Sarah King", email: "sarah@domain.com", date: "Feb 05, 2024", status: "LOGGED IN" },
        { id: 3, name: "Alex Miller", email: "alex@domain.com", date: "Mar 18, 2024", status: "TERMINATED" }
    ]);

    // --- CHANGE PASSWORD MODAL STATES ---
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [passwordForm, setPasswordForm] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    });
    const [contactSettings, setContactSettings] = useState({
        heroTitle: "Get In Touch",
        heroSubtitle:
            "We're here to answer your questions and guide you through your academic journey. Our dedicated support team is ready to assist you at every step.",

        phone: "+8801344250361",
        whatsapp: "+91 8910001280",
        email: "edu.provatsoft@gmail.com",

        address:
            "Roy Bhavan, 916/2, Bowbazar, Noapara-7460, Abhaynagar, Jessore, Khulna, Bangladesh",

        footerTitle: "Global Reach, Local Support",

        footerDescription:
            "Our platform connects students with universities worldwide. No matter where you are, our support infrastructure ensures you never have to navigate the complex world of admissions alone."
    });

    const handleCreateChange = (e) => {
        const { name, value } = e.target;
        setCreateForm(prev => ({ ...prev, [name]: value }));
    };

    const handlePasswordChange = (e) => {
        const { name, value } = e.target;
        setPasswordForm(prev => ({ ...prev, [name]: value }));
    };
    const handleContactChange = (e) => {
        const { name, value } = e.target;

        setContactSettings(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleContactSave = (e) => {
        e.preventDefault();

        console.log(contactSettings);

        alert("Contact settings saved successfully.");

        // Later:
        // axios.put("/api/contact/settings", contactSettings)
    };

    const handleCreateAdminSubmit = async (e) => {
        e.preventDefault();

        if (
            !createForm.fullName ||
            !createForm.email ||
            !createForm.tempPassword
        ) {
            alert("Please fill in all fields.");
            return;
        }

        try {
            const token = localStorage.getItem("token");

            const response = await axios.post(
                "http://localhost:5000/api/superadmin/create",
                {
                    name: createForm.fullName,
                    email: createForm.email,
                    password: createForm.tempPassword,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            alert(response.data.message);

            const options = {
                month: "short",
                day: "2-digit",
                year: "numeric",
            };

            const formattedDate = new Date().toLocaleDateString(
                "en-US",
                options
            );

            const newAdmin = {
                id: Date.now(),
                name: createForm.fullName,
                email: createForm.email,
                date: formattedDate,
                status: "ACTIVE",
            };

            setAdminsList((prev) => [...prev, newAdmin]);

            setCreateForm({
                fullName: "",
                email: "",
                tempPassword: "",
            });

        } catch (error) {
            console.error(error);

            alert(
                error.response?.data?.message ||
                "Failed to create Super Admin."
            );
        }
    };
    // --- SUBMIT ACTION FOR MODAL PASSWORD CHANGE ---
    const handlePasswordSubmit = async (e) => {
        e.preventDefault();
        if (!passwordForm.currentPassword || !passwordForm.newPassword || !passwordForm.confirmPassword) {
            alert("Please fill out all password fields.");
            return;
        }
        if (passwordForm.newPassword !== passwordForm.confirmPassword) {
            alert("New Password and Confirm Password do not match!");
            return;
        }

        try {
            const token = localStorage.getItem("token");

            const response = await axios.post(
                "http://localhost:5000/api/auth/change-password",
                {
                    currentPassword: passwordForm.currentPassword,
                    newPassword: passwordForm.newPassword,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            alert(response.data.message);

            setPasswordForm({
                currentPassword: "",
                newPassword: "",
                confirmPassword: "",
            });

            setIsModalOpen(false);

        } catch (error) {
            console.error(error);

            alert(
                error.response?.data?.message ||
                "Failed to update password"
            );
        }
    };

    // --- TERMINATE ACTION TRIGGER ---
    const handleTerminate = (id) => {
        setAdminsList(prev =>
            prev.map(admin =>
                admin.id === id ? { ...admin, status: "TERMINATED" } : admin
            )
        );
    };

    const getStatusBadgeStyle = (status) => {
        const base = {
            padding: "4px 8px",
            borderRadius: "4px",
            fontSize: "10px",
            fontWeight: "700",
            display: "inline-block",
            letterSpacing: "0.2px"
        };

        switch (status) {
            case "ACTIVE":
                return { ...base, backgroundColor: "#EAFAF1", color: "#22C55E" };
            case "LOGGED IN":
                return { ...base, backgroundColor: "#EFF6FF", color: "#3B82F6" };
            case "TERMINATED":
                return { ...base, backgroundColor: "#FEF2F2", color: "#EF4444" };
            default:
                return base;
        }
    };

    return (
        <div style={styles.viewWrapper}>

            {/* MAIN HEADER TITLE */}
            <div style={styles.systemHeader}>
                <h2 style={styles.mainTitle}>System Control Center</h2>
                <p style={styles.subTitle}>
                    Manage global privileges and system-wide communications.
                </p>
            </div>

            {/* PROFILE CARD */}
            <div style={styles.profileCard}>
                <div style={styles.avatarWrapper}>
                    <img
                        src={profileImg}
                        alt="Admin Avatar"
                        style={styles.profileImage}
                        onError={(e) => {
                            e.target.src =
                                "https://ui-avatars.com/api/?name=Admin&background=2D5A61&color=fff";
                        }}
                    />
                    <div style={styles.verifiedBadge}>✓</div>
                </div>

                <h3 style={styles.profileName}>Jonathan Doe</h3>
                <div style={styles.profileMetaText}>
                    <strong style={styles.darkText}>admin@edu.provatsoft.com</strong>
                </div>

                {/* Opens popup modal inside the same page view */}
                <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    style={styles.changePasswordBtn}
                >
                    Change Password
                </button>
            </div>

            {/* LOWER WORKFLOW GRID */}
            <div style={styles.formsLayoutGrid}>

                {/* LEFT PANEL: ADMIN ENTRY FORM */}
                <div style={styles.formCard}>
                    <div style={styles.panelTitleFlex}>
                        <span style={styles.panelIcon}>👤+</span>
                        <h4 style={styles.cardHeaderTitle}>Create Super Admin</h4>
                    </div>

                    <form onSubmit={handleCreateAdminSubmit} style={{ display: "flex", flexDirection: "column" }}>
                        <div style={styles.inputGroup}>
                            <label style={styles.fieldLabel}>Full Name</label>
                            <input
                                name="fullName"
                                placeholder="e.g. Jonathan Doe"
                                value={createForm.fullName}
                                onChange={handleCreateChange}
                                style={styles.textInput}
                            />
                        </div>

                        <div style={styles.inputGroup}>
                            <label style={styles.fieldLabel}>Email</label>
                            <input
                                name="email"
                                type="email"
                                placeholder="admin@domain.com"
                                value={createForm.email}
                                onChange={handleCreateChange}
                                style={styles.textInput}
                            />
                        </div>

                        <div style={styles.inputGroup}>
                            <label style={styles.fieldLabel}>Temporary Password</label>
                            <input
                                type="password"
                                name="tempPassword"
                                placeholder="••••••••"
                                value={createForm.tempPassword}
                                onChange={handleCreateChange}
                                style={styles.textInput}
                            />
                        </div>

                        <button type="submit" style={styles.primarySubmitBtn}>
                            Create Admin
                        </button>
                    </form>
                </div>

                {/* RIGHT PANEL: LIVE ADMINS TABLE DISPLAY */}
                <div style={styles.formCard}>
                    <div style={styles.panelTitleFlex}>
                        <span style={styles.panelIcon}>👥</span>
                        <h4 style={styles.cardHeaderTitle}>Admins</h4>
                    </div>

                    <div style={{ overflowX: "auto", marginTop: "8px" }}>
                        <table style={styles.table}>
                            <thead>
                                <tr style={styles.theadRow}>
                                    <th style={styles.th}>Name</th>
                                    <th style={styles.th}>Created Date</th>
                                    <th style={styles.th}>Status</th>
                                    <th style={{ ...styles.th, textAlign: "right" }}>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {adminsList.map((admin) => (
                                    <tr key={admin.id} style={styles.tbodyRow}>
                                        <td style={styles.td}>
                                            <div style={{ fontWeight: "600", color: "#1E293B" }}>{admin.name}</div>
                                            <div style={{ fontSize: "11px", color: "#94A3B8" }}>{admin.email}</div>
                                        </td>
                                        <td style={{ ...styles.td, color: "#64748B" }}>
                                            {admin.date}
                                        </td>
                                        <td style={styles.td}>
                                            <span style={getStatusBadgeStyle(admin.status)}>
                                                {admin.status}
                                            </span>
                                        </td>
                                        <td style={{ ...styles.td, textAlign: "right" }}>
                                            {admin.status !== "TERMINATED" ? (
                                                <button
                                                    type="button"
                                                    onClick={() => handleTerminate(admin.id)}
                                                    style={styles.terminateActionTextLink}
                                                >
                                                    Terminate
                                                </button>
                                            ) : (
                                                <span style={{ fontSize: "12px", color: "#CBD5E1", fontStyle: "italic" }}>
                                                    Disabled
                                                </span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <button type="button" style={styles.outlineActionBtn}>
                        View All Administrators
                    </button>
                </div>

            </div>
            <div
                style={{
                    ...styles.formCard,
                    maxWidth: "1120px",
                    margin: "35px auto 0"
                }}
            >
                <div style={styles.panelTitleFlex}>
                    <span style={styles.panelIcon}>📞</span>
                    <h4 style={styles.cardHeaderTitle}>
                        Website Contact Settings
                    </h4>
                </div>

                <form onSubmit={handleContactSave}>

                    <div style={styles.inputGroup}>
                        <label style={styles.fieldLabel}>Hero Title</label>

                        <input
                            name="heroTitle"
                            value={contactSettings.heroTitle}
                            onChange={handleContactChange}
                            style={styles.textInput}
                        />
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.fieldLabel}>Hero Subtitle</label>

                        <textarea
                            name="heroSubtitle"
                            value={contactSettings.heroSubtitle}
                            onChange={handleContactChange}
                            style={{
                                ...styles.textInput,
                                minHeight: "90px"
                            }}
                        />
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.fieldLabel}>Phone Number</label>

                        <input
                            name="phone"
                            value={contactSettings.phone}
                            onChange={handleContactChange}
                            style={styles.textInput}
                        />
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.fieldLabel}>WhatsApp Number</label>

                        <input
                            name="whatsapp"
                            value={contactSettings.whatsapp}
                            onChange={handleContactChange}
                            style={styles.textInput}
                        />
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.fieldLabel}>Email</label>

                        <input
                            name="email"
                            value={contactSettings.email}
                            onChange={handleContactChange}
                            style={styles.textInput}
                        />
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.fieldLabel}>Office Address</label>

                        <textarea
                            name="address"
                            value={contactSettings.address}
                            onChange={handleContactChange}
                            style={{
                                ...styles.textInput,
                                minHeight: "90px"
                            }}
                        />
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.fieldLabel}>Footer Title</label>

                        <input
                            name="footerTitle"
                            value={contactSettings.footerTitle}
                            onChange={handleContactChange}
                            style={styles.textInput}
                        />
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.fieldLabel}>Footer Description</label>

                        <textarea
                            name="footerDescription"
                            value={contactSettings.footerDescription}
                            onChange={handleContactChange}
                            style={{
                                ...styles.textInput,
                                minHeight: "90px"
                            }}
                        />
                    </div>

                    <button
                        type="submit"
                        style={styles.primarySubmitBtn}
                    >
                        Save Contact Settings
                    </button>

                </form>

            </div>

            {/* ================= MODAL CHANGE PASSWORD POPUP INTERFACE ================= */}
            {isModalOpen && (
                <div style={styles.modalOverlay}>
                    <div style={styles.modalCard}>

                        <div style={styles.modalHeaderFlex}>
                            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                                <span style={{ fontSize: "16px" }}>🔒</span>
                                <h4 style={styles.modalTitle}>Update Admin Password</h4>
                            </div>
                            <button
                                type="button"
                                onClick={() => setIsModalOpen(false)}
                                style={styles.closeModalCross}
                            >
                                ✕
                            </button>
                        </div>

                        <p style={styles.modalSubText}>
                            Ensure your account remains safe by assigning a secure, unique password credential setup.
                        </p>

                        <form onSubmit={handlePasswordSubmit}>
                            <div style={styles.inputGroup}>
                                <label style={styles.fieldLabel}>Current Password</label>
                                <input
                                    type="password"
                                    name="currentPassword"
                                    placeholder="••••••••"
                                    value={passwordForm.currentPassword}
                                    onChange={handlePasswordChange}
                                    style={styles.textInput}
                                />
                            </div>

                            <div style={styles.inputGroup}>
                                <label style={styles.fieldLabel}>New Password</label>
                                <input
                                    type="password"
                                    name="newPassword"
                                    placeholder="••••••••"
                                    value={passwordForm.newPassword}
                                    onChange={handlePasswordChange}
                                    style={styles.textInput}
                                />
                            </div>

                            <div style={styles.inputGroup}>
                                <label style={styles.fieldLabel}>Confirm New Password</label>
                                <input
                                    type="password"
                                    name="confirmPassword"
                                    placeholder="••••••••"
                                    value={passwordForm.confirmPassword}
                                    onChange={handlePasswordChange}
                                    style={styles.textInput}
                                />
                            </div>

                            <div style={styles.modalActionButtonsFlex}>
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    style={styles.modalCancelBtn}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    style={styles.modalSaveBtn}
                                >
                                    Save Changes
                                </button>
                            </div>
                        </form>

                    </div>
                </div>
            )}

        </div>
    );
}

/* ================= COMPREHENSIVE STYLES CONFIGURATION SHEET ================= */
const styles = {
    viewWrapper: {
        padding: "40px 32px 64px 32px",
        background: "#F8FAFB",
        minHeight: "100vh",
        fontFamily: "'Inter', sans-serif",
        position: "relative"
    },
    systemHeader: {
        textAlign: "center",
        marginBottom: "36px"
    },
    mainTitle: {
        fontSize: "20px",
        fontWeight: "600",
        color: "#1E293B",
        margin: "0 0 6px 0"
    },
    subTitle: {
        fontSize: "13px",
        color: "#64748B",
        margin: 0
    },
    profileCard: {
        background: "#ffffff",
        maxWidth: "520px",
        margin: "0 auto 40px auto",
        padding: "32px 40px",
        borderRadius: "24px",
        textAlign: "center",
        border: "1px solid #EEF2F6",
        boxShadow: "0 4px 20px rgba(148, 163, 184, 0.04)"
    },
    avatarWrapper: {
        position: "relative",
        width: "96px",
        height: "96px",
        margin: "0 auto 16px"
    },
    profileImage: {
        width: "100%",
        height: "100%",
        borderRadius: "50%",
        objectFit: "cover",
        border: "1px solid #E2E8F0"
    },
    verifiedBadge: {
        position: "absolute",
        bottom: "2px",
        right: "2px",
        background: "#2D5A61",
        color: "#ffffff",
        width: "20px",
        height: "20px",
        borderRadius: "50%",
        fontSize: "10px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: "bold",
        border: "2px solid #ffffff"
    },
    profileName: {
        fontSize: "16px",
        fontWeight: "600",
        color: "#1E293B",
        margin: "0 0 4px 0"
    },
    profileMetaText: {
        fontSize: "13px",
        color: "#64748B",
        marginBottom: "14px"
    },
    darkText: {
        color: "#1E293B",
        fontWeight: "500"
    },
    changePasswordBtn: {
        padding: "9px 20px",
        border: "none",
        background: "#89B6BC",
        color: "#1C393D",
        fontSize: "13px",
        fontWeight: "600",
        borderRadius: "8px",
        cursor: "pointer",
        transition: "opacity 0.2s"
    },
    formsLayoutGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(460px, 1fr))",
        gap: "32px",
        maxWidth: "1120px",
        margin: "0 auto"
    },
    formCard: {
        background: "#ffffff",
        padding: "32px",
        borderRadius: "16px",
        border: "1px solid #EEF2F6",
        boxShadow: "0 4px 24px rgba(148, 163, 184, 0.03)",
        display: "flex",
        flexDirection: "column"
    },
    panelTitleFlex: {
        display: "flex",
        alignItems: "center",
        gap: "10px",
        marginBottom: "24px"
    },
    panelIcon: {
        fontSize: "15px",
        color: "#475569"
    },
    cardHeaderTitle: {
        fontSize: "14px",
        fontWeight: "600",
        color: "#1E293B",
        margin: 0
    },
    inputGroup: {
        display: "flex",
        flexDirection: "column",
        marginBottom: "18px"
    },
    fieldLabel: {
        fontSize: "12px",
        fontWeight: "500",
        color: "#475569",
        marginBottom: "8px"
    },
    textInput: {
        padding: "11px 14px",
        border: "1px solid #DDE3EA",
        borderRadius: "8px",
        fontSize: "13px",
        color: "#1E293B",
        outline: "none",
        background: "#ffffff"
    },
    primarySubmitBtn: {
        marginTop: "12px",
        padding: "12px",
        border: "none",
        borderRadius: "8px",
        background: "#2D5A61",
        color: "#ffffff",
        fontSize: "13px",
        fontWeight: "600",
        cursor: "pointer",
        width: "100%"
    },
    table: {
        width: "100%",
        borderCollapse: "collapse",
        textAlign: "left",
        marginBottom: "24px"
    },
    theadRow: {
        borderBottom: "1px solid #EDF2F7"
    },
    th: {
        padding: "12px 8px",
        fontSize: "11px",
        fontWeight: "600",
        color: "#718096",
        textTransform: "uppercase",
        letterSpacing: "0.5px"
    },
    tbodyRow: {
        borderBottom: "1px solid #F7FAFC"
    },
    td: {
        padding: "14px 8px",
        fontSize: "13px",
        color: "#4A5568",
        verticalAlign: "middle"
    },
    terminateActionTextLink: {
        background: "none",
        border: "none",
        color: "#EF4444",
        fontSize: "12px",
        fontWeight: "600",
        cursor: "pointer",
        padding: "4px 8px",
        borderRadius: "4px",
        transition: "background 0.2s"
    },
    outlineActionBtn: {
        width: "100%",
        padding: "11px",
        border: "1px solid #E2E8F0",
        background: "#ffffff",
        color: "#718096",
        fontSize: "13px",
        fontWeight: "500",
        borderRadius: "8px",
        cursor: "pointer",
        marginTop: "auto"
    },

    /* ================= POPUP FIXED MODAL PORTAL WINDOW STYLES ================= */
    modalOverlay: {
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(15, 23, 42, 0.45)", // Semi-transparent dark blur feel
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,
        padding: "20px",
        backdropFilter: "blur(4px)"
    },
    modalCard: {
        background: "#ffffff",
        borderRadius: "16px",
        width: "100%",
        maxWidth: "460px",
        padding: "32px",
        boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
        border: "1px solid #EEF2F6",
        animation: "modalFadeIn 0.2s ease-out"
    },
    modalHeaderFlex: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: "12px"
    },
    modalTitle: {
        fontSize: "15px",
        fontWeight: "600",
        color: "#1E293B",
        margin: 0
    },
    closeModalCross: {
        background: "none",
        border: "none",
        color: "#94A3B8",
        fontSize: "14px",
        cursor: "pointer",
        padding: "4px"
    },
    modalSubText: {
        fontSize: "13px",
        color: "#64748B",
        margin: "0 0 24px 0",
        lineHeight: "1.5"
    },
    modalActionButtonsFlex: {
        display: "flex",
        justifyContent: "flex-end",
        gap: "12px",
        marginTop: "28px"
    },
    modalCancelBtn: {
        padding: "10px 18px",
        border: "1px solid #E2E8F0",
        borderRadius: "8px",
        background: "#ffffff",
        color: "#64748B",
        fontSize: "13px",
        fontWeight: "500",
        cursor: "pointer"
    },
    modalSaveBtn: {
        padding: "10px 20px",
        border: "none",
        borderRadius: "8px",
        background: "#2D5A61",
        color: "#ffffff",
        fontSize: "13px",
        fontWeight: "600",
        cursor: "pointer"
    },
    sectionDivider: {
        margin: "28px 0 18px",
        paddingBottom: "10px",
        borderBottom: "1px solid #E5E7EB"
    },

    sectionHeading: {
        fontSize: "15px",
        fontWeight: "600",
        color: "#2D5A61",
        margin: 0
    },

    twoColumnGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: "18px"
    },

};