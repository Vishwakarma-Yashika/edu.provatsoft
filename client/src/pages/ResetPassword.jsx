import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function ResetPassword() {

    const navigate = useNavigate();

    const [password, setPassword] = useState("");

    const email =
        localStorage.getItem("resetEmail");

    const handleReset = async (e) => {

        e.preventDefault();

        try {

            const res = await axios.post(
                "http://localhost:5000/api/auth/reset-password",
                {
                    email,
                    password,
                }
            );

            alert(res.data.message);

            localStorage.removeItem("resetEmail");

            navigate("/login");

        } catch (err) {

            console.log(err);

            alert(
                err.response?.data?.message ||
                "Password reset failed"
            );
        }
    };

    return (
        <>
            <Navbar />
            <div style={styles.container}>
                <div style={styles.box}>

                    <h2 style={styles.title}>
                        Reset Password
                    </h2>

                    <form
                        onSubmit={handleReset}
                        style={styles.form}
                    >

                        <input
                            type="password"
                            placeholder="Enter New Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            style={styles.input}
                        />

                        <button
                            type="submit"
                            style={styles.button}
                        >
                            Reset Password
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
        boxShadow: "0 10px 30px rgba(17, 45, 50, 0.08)",
    },

    title: {
        fontSize: "30px",
        marginBottom: "20px",
        textAlign: "center",
        color: "#112D32",
        fontWeight: "700",
        letterSpacing: "-0.5px",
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
        transition: "all 0.2s ease",
    },

    button: {
        padding: "14px",
        borderRadius: "10px",
        border: "none",
        background: "#254E58",
        color: "#FFFFFF",
        fontWeight: "bold",
        cursor: "pointer",
        transition: "0.2s ease",
        boxShadow: "0 6px 18px rgba(37, 78, 88, 0.25)",
    },
};