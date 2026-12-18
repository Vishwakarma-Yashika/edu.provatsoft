import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function VerifyOtp() {

    const navigate = useNavigate();

    const [otp, setOtp] = useState("");

    const email =
        localStorage.getItem("resetEmail");

    const handleVerify = async (e) => {

        e.preventDefault();

        try {

            const res = await axios.post(
                "http://localhost:5000/api/auth/verify-otp",
                {
                    email,
                    otp,
                }
            );

            alert(res.data.message);

            navigate("/reset-password");

        } catch (err) {

            console.log(err);

            alert(
                err.response?.data?.message ||
                "OTP verification failed"
            );
        }
    };

    return (
        <>
            <Navbar />
            <div style={styles.container}>

                <div style={styles.box}>

                    <h2 style={styles.title}>
                        Verify OTP
                    </h2>

                    <p style={styles.subtitle}>
                        Enter OTP sent to your email
                    </p>

                    <form
                        onSubmit={handleVerify}
                        style={styles.form}
                    >

                        <input
                            type="text"
                            placeholder="Enter OTP"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value)}
                            style={styles.input}
                        />

                        <button
                            type="submit"
                            style={styles.button}
                        >
                            Verify OTP
                        </button>

                    </form>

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
        color: "#112D32",
    },

    box: {
        width: "400px",
        padding: "35px",
        background: "#FFFFFF",
        borderRadius: "18px",
        border: "1px solid #DDE3EA",
        boxShadow: "0 10px 30px rgba(17, 45, 50, 0.10)",
    },

    title: {
        fontSize: "30px",
        marginBottom: "10px",
        textAlign: "center",
        color: "#112D32",
        fontWeight: "700",
    },

    subtitle: {
        color: "#64748B",
        textAlign: "center",
        marginBottom: "25px",
        fontSize: "14px",
    },

    form: {
        display: "flex",
        flexDirection: "column",
        gap: "18px",
    },

    input: {
        padding: "14px",
        borderRadius: "10px",
        border: "1px solid #DDE3EA",
        background: "#F8FAFB",
        color: "#112D32",
        outline: "none",
        transition: "0.2s ease",
    },

    button: {
        padding: "14px",
        borderRadius: "10px",
        border: "none",
        background: "#254E58",
        color: "#FFFFFF",
        fontWeight: "bold",
        cursor: "pointer",
        boxShadow: "0 6px 18px rgba(37, 78, 88, 0.25)",
        transition: "0.2s ease",
    },
};