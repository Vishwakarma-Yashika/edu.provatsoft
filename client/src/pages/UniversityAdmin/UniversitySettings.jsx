import React, { useState } from "react";
import profileImg from "../../assets/profile.jpeg"; // ✅ FIXED PATH
import axios from "axios";

export default function UniversitySettingsCenter() {

    const adminProfile = {
        name: "University Administrator",
        email: "admin@sharda.edu.in",
        role: "Super Admin",
        institution: "Sharda University",
        location: "Greater Noida, India"
    };

    const [passwordForm, setPasswordForm] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    });

    const [notificationForm, setNotificationForm] = useState({
        title: "",
        message: "",
        audience: "All Students"
    });

    const [notificationHistory, setNotificationHistory] = useState([]);

    const handleChange = (e, setter) => {
        const { name, value } = e.target;
        setter(prev => ({ ...prev, [name]: value }));
    };

    const handlePasswordSubmit = async (e) => {
        e.preventDefault();

        if (!passwordForm.currentPassword || !passwordForm.newPassword || !passwordForm.confirmPassword) {
            alert("Fill all password fields");
            return;
        }

        if (passwordForm.newPassword !== passwordForm.confirmPassword) {
            alert("Passwords do not match");
            return;
        }

        try {
            const token = localStorage.getItem("token");

            const response = await axios.post(
                "http://localhost:5000/api/auth/change-password",
                {
                    currentPassword: passwordForm.currentPassword,
                    newPassword: passwordForm.newPassword
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(response.data.message);

            setPasswordForm({
                currentPassword: "",
                newPassword: "",
                confirmPassword: ""
            });

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Failed to update password"
            );
        }
    };

    const handleNotificationSubmit = (e) => {
        e.preventDefault();

        if (!notificationForm.title || !notificationForm.message) {
            alert("Fill all fields");
            return;
        }

        const newNotif = {
            id: Date.now(),
            ...notificationForm,
            date: new Date().toLocaleDateString()
        };

        setNotificationHistory([newNotif, ...notificationHistory]);

        setNotificationForm({
            title: "",
            message: "",
            audience: "All Students"
        });

        alert("Notification sent");
    };

    return (
        <div style={styles.wrapper}>
            <div style={styles.container}>

                {/* HEADER */}
                <h2 style={styles.title}>Settings</h2>

                <p style={styles.subtitle}>
                    Manage security and notifications for your university system
                </p>

                {/* PROFILE */}
                <div style={styles.profileCard}>
                    <img
                        src={profileImg}
                        alt="admin"
                        style={styles.avatar}
                        onError={(e) => {
                            e.target.src =
                                "https://ui-avatars.com/api/?name=Admin&background=254E58&color=fff";
                        }}
                    />

                    <div>
                        <h3 style={styles.name}>{adminProfile.name}</h3>
                        <p style={styles.text}>{adminProfile.email}</p>
                        <p style={styles.text}>{adminProfile.institution}</p>
                    </div>
                </div>

                {/* GRID */}
                <div style={styles.grid}>

                    {/* PASSWORD */}
                    <form onSubmit={handlePasswordSubmit} style={styles.card}>
                        <h3 style={styles.cardTitle}>Account Security</h3>

                        <input
                            name="currentPassword"
                            value={passwordForm.currentPassword}
                            onChange={(e) => handleChange(e, setPasswordForm)}
                            placeholder="Current Password"
                            style={styles.input}
                        />

                        <input
                            name="newPassword"
                            value={passwordForm.newPassword}
                            onChange={(e) => handleChange(e, setPasswordForm)}
                            placeholder="New Password"
                            style={styles.input}
                        />

                        <input
                            name="confirmPassword"
                            value={passwordForm.confirmPassword}
                            onChange={(e) => handleChange(e, setPasswordForm)}
                            placeholder="Confirm Password"
                            style={styles.input}
                        />

                        <button style={styles.primaryBtn}>Update Password</button>
                    </form>

                    {/* NOTIFICATION */}
                    <form onSubmit={handleNotificationSubmit} style={styles.card}>
                        <h3 style={styles.cardTitle}>Send Notifications</h3>

                        <select
                            name="audience"
                            value={notificationForm.audience}
                            onChange={(e) => handleChange(e, setNotificationForm)}
                            style={styles.input}
                        >
                            <option>All Students</option>
                            <option>Pending Applicants</option>
                            <option>Accepted Students</option>
                        </select>

                        <input
                            name="title"
                            value={notificationForm.title}
                            onChange={(e) => handleChange(e, setNotificationForm)}
                            placeholder="Title"
                            style={styles.input}
                        />

                        <textarea
                            name="message"
                            value={notificationForm.message}
                            onChange={(e) => handleChange(e, setNotificationForm)}
                            placeholder="Message"
                            style={{ ...styles.input, height: 100 }}
                        />

                        <button style={{ ...styles.primaryBtn, background: "#254E58" }}>
                            Send Notification
                        </button>
                    </form>
                </div>

                {/* HISTORY */}
                <div style={styles.cardFull}>
                    <h3 style={styles.cardTitle}>Notification History</h3>

                    {notificationHistory.map(item => (
                        <div key={item.id} style={styles.historyItem}>
                            <b>{item.title}</b>
                            <p>{item.message}</p>
                            <small>{item.audience} • {item.date}</small>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}

/* ================= STYLES ================= */
const styles = {
    wrapper: {
        minHeight: "100vh",
        background: "#F8FAFB",
        padding: "30px"
    },
    container: {
        maxWidth: "1000px",
        margin: "0 auto",
        fontFamily: "Arial"
    },
    title: {
        fontSize: "24px",
        color: "#112D32",
        marginBottom: "5px"
    },
    subtitle: {
        color: "#64748B",
        marginBottom: "20px"
    },
    profileCard: {
        background: "#fff",
        padding: "20px",
        borderRadius: "12px",
        display: "flex",
        gap: "15px",
        alignItems: "center",
        marginBottom: "20px"
    },
    avatar: {
        width: "70px",
        height: "70px",
        borderRadius: "50%"
    },
    name: {
        margin: 0,
        color: "#112D32"
    },
    text: {
        margin: "2px 0",
        color: "#64748B",
        fontSize: "13px"
    },
    grid: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "20px"
    },
    card: {
        background: "#fff",
        padding: "20px",
        borderRadius: "12px",
        display: "flex",
        flexDirection: "column",
        gap: "10px"
    },
    cardFull: {
        background: "#fff",
        padding: "20px",
        borderRadius: "12px",
        marginTop: "20px"
    },
    cardTitle: {
        marginBottom: "10px",
        color: "#254E58"
    },
    input: {
        padding: "10px",
        borderRadius: "8px",
        border: "1px solid #ddd",
        outline: "none"
    },
    primaryBtn: {
        padding: "10px",
        background: "#112D32",
        color: "#fff",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer"
    },
    historyItem: {
        padding: "10px",
        borderBottom: "1px solid #eee"
    }
};