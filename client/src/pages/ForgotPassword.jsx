import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function ForgotPassword() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");

    const handleSendOtp = async () => {

        if (!email) {
            alert("Please enter email");
            return;
        }

        try {

            const res = await axios.post(
                "http://localhost:5000/api/auth/send-otp",
                { email }
            );

            // SUCCESS MESSAGE
            alert("OTP Sent Successfully 🚀");

            // SAVE EMAIL TEMPORARILY
            localStorage.setItem("resetEmail", email);

            // MOVE TO VERIFY OTP PAGE
            navigate("/verify-otp");

        } catch (err) {

            console.log(err);

            alert(
                err.response?.data?.message ||
                "Failed to send OTP"
            );
        }
    };

    return (
        <>
            <Navbar />
            <div style={styles.container}>

                <div style={styles.box}>

                    <h2 style={styles.title}>
                        Forgot Password
                    </h2>

                    <p style={styles.subtitle}>
                        Enter your registered email to receive OTP
                    </p>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        style={styles.input}
                    />

                    <button
                        onClick={handleSendOtp}
                        style={styles.button}
                    >
                        Send OTP
                    </button>

                </div>

            </div>
        </>
    );
}

const styles = {

    container: {
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#F8FAFB",
        padding: "20px",
    },

    box: {
        width: "380px",
        padding: "35px",
        borderRadius: "18px",
        background: "#FFFFFF",
        color: "#112D32",
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        boxShadow: "0 10px 30px rgba(17, 45, 50, 0.10)",
        border: "1px solid #DDE3EA",
    },

    title: {
        textAlign: "center",
        fontSize: "28px",
        margin: 0,
        color: "#112D32",
        fontWeight: "700",
        letterSpacing: "-0.3px",
    },

    subtitle: {
        textAlign: "center",
        color: "#64748B",
        fontSize: "14px",
        marginTop: "-10px",
    },

    input: {
        padding: "14px",
        borderRadius: "10px",
        border: "1px solid #DDE3EA",
        background: "#F8FAFB",
        color: "#112D32",
        outline: "none",
        fontSize: "15px",
        transition: "0.2s ease",
    },

    button: {
        padding: "14px",
        borderRadius: "10px",
        border: "none",
        background: "#254E58",
        color: "white",
        fontWeight: "bold",
        fontSize: "15px",
        cursor: "pointer",
        boxShadow: "0 6px 18px rgba(37, 78, 88, 0.25)",
        transition: "0.2s ease",
    },
};