import React, { useState } from "react";
import profileImg from "../../assets/profile.jpeg"; // ✅ FIXED IMPORT

export default function SystemControlCenter() {
    const [createForm, setCreateForm] = useState({
        fullName: "",
        email: "",
        adminId: "",
        tempPassword: "",
        role: "System Administrator"
    });

    const [announcement, setAnnouncement] = useState({
        bannerTitle: "System Maintenance",
        message: "March 24th, 02:00 UTC. Expect 15 mins of downtime.",
        priority: "Low",
        isVisible: true
    });

    const handleCreateChange = (e) => {
        const { name, value } = e.target;
        setCreateForm(prev => ({ ...prev, [name]: value }));
    };

    const handleAnnouncementChange = (e) => {
        const { name, value } = e.target;
        setAnnouncement(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div style={styles.viewWrapper}>

            {/* HEADER */}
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
                        src={profileImg}   // ✅ FIXED HERE
                        alt="Root Admin Avatar"
                        style={styles.profileImage}
                        onError={(e) => {
                            e.target.src =
                                "https://ui-avatars.com/api/?name=Root+Admin&background=2D5A61&color=fff";
                        }}
                    />
                    <div style={styles.verifiedBadge}>✓</div>
                </div>

                <h3 style={styles.profileName}>Root Admin</h3>
                <div style={styles.profileBadges}>SUPER ADMIN • SYSTEM OWNER</div>

                <div style={styles.profileMetaText}>
                    Admin ID: <span style={styles.darkText}>ADM-2024-001</span>
                </div>
                <div style={styles.profileMetaText}>
                    Email: <strong style={styles.darkText}>admin@edu.provatsoft.com</strong>
                </div>

                <button style={styles.changePasswordBtn}>
                    Change Password
                </button>
            </div>

            {/* FORMS */}
            <div style={styles.formsLayoutGrid}>

                {/* CREATE ADMIN */}
                <div style={styles.formCard}>
                    <h4 style={styles.cardHeaderTitle}>Create Super Admin</h4>

                    <input
                        name="fullName"
                        placeholder="Full Name"
                        value={createForm.fullName}
                        onChange={handleCreateChange}
                        style={styles.textInput}
                    />

                    <input
                        name="email"
                        placeholder="Email"
                        value={createForm.email}
                        onChange={handleCreateChange}
                        style={styles.textInput}
                    />

                    <input
                        name="adminId"
                        placeholder="Admin ID"
                        value={createForm.adminId}
                        onChange={handleCreateChange}
                        style={styles.textInput}
                    />

                    <input
                        type="password"
                        name="tempPassword"
                        placeholder="Temporary Password"
                        value={createForm.tempPassword}
                        onChange={handleCreateChange}
                        style={styles.textInput}
                    />

                    <button style={styles.primarySubmitBtn}>
                        Create Admin
                    </button>
                </div>

                {/* ANNOUNCEMENT */}
                <div style={styles.formCard}>
                    <h4 style={styles.cardHeaderTitle}>Announcement Bar</h4>

                    <input
                        name="bannerTitle"
                        value={announcement.bannerTitle}
                        onChange={handleAnnouncementChange}
                        style={styles.textInput}
                        placeholder="Banner Title"
                    />

                    <textarea
                        name="message"
                        value={announcement.message}
                        onChange={handleAnnouncementChange}
                        style={styles.textAreaInput}
                        placeholder="Message"
                    />

                    <button style={styles.primarySubmitBtn}>
                        Publish Announcement
                    </button>
                </div>

            </div>
        </div>
    );
}

/* ================= STYLES ================= */

const styles = {
    viewWrapper: {
        padding: "20px",
        background: "#F8FAFB",
        minHeight: "100vh",
        fontFamily: "Inter, sans-serif"
    },

    systemHeader: {
        textAlign: "center",
        marginBottom: "30px"
    },

    mainTitle: {
        fontSize: "22px",
        fontWeight: "700"
    },

    subTitle: {
        fontSize: "13px",
        color: "#64748B"
    },

    profileCard: {
        background: "#fff",
        maxWidth: "600px",
        margin: "0 auto 30px",
        padding: "30px",
        borderRadius: "20px",
        textAlign: "center",
        boxShadow: "0 4px 20px rgba(0,0,0,0.05)"
    },

    avatarWrapper: {
        position: "relative",
        width: "100px",
        height: "100px",
        margin: "0 auto 15px"
    },

    profileImage: {
        width: "100%",
        height: "100%",
        borderRadius: "50%",
        objectFit: "cover"
    },

    verifiedBadge: {
        position: "absolute",
        bottom: 5,
        right: 5,
        background: "#2D5A61",
        color: "#fff",
        width: "18px",
        height: "18px",
        borderRadius: "50%",
        fontSize: "10px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
    },

    profileName: {
        fontSize: "16px",
        fontWeight: "600"
    },

    profileBadges: {
        fontSize: "11px",
        color: "#2D5A61",
        fontWeight: "600",
        marginBottom: "10px"
    },

    profileMetaText: {
        fontSize: "13px",
        color: "#64748B",
        marginBottom: "5px"
    },

    darkText: {
        color: "#111"
    },

    changePasswordBtn: {
        marginTop: "15px",
        padding: "10px 18px",
        border: "none",
        background: "#2D5A61",
        color: "#fff",
        borderRadius: "8px",
        cursor: "pointer"
    },

    formsLayoutGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: "20px"
    },

    formCard: {
        background: "#fff",
        padding: "20px",
        borderRadius: "16px",
        boxShadow: "0 3px 15px rgba(0,0,0,0.05)",
        display: "flex",
        flexDirection: "column",
        gap: "10px"
    },

    cardHeaderTitle: {
        fontSize: "14px",
        fontWeight: "600",
        marginBottom: "10px"
    },

    textInput: {
        padding: "10px",
        border: "1px solid #ddd",
        borderRadius: "8px",
        fontSize: "13px"
    },

    textAreaInput: {
        padding: "10px",
        border: "1px solid #ddd",
        borderRadius: "8px",
        minHeight: "80px",
        fontSize: "13px"
    },

    primarySubmitBtn: {
        marginTop: "10px",
        padding: "10px",
        border: "none",
        borderRadius: "8px",
        background: "#2D5A61",
        color: "#fff",
        cursor: "pointer"
    }
};