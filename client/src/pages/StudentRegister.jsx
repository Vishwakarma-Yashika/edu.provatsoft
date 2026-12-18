import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";
import logo from "../assets/logo-provatsoft.png";
import axios from "axios";

export default function StudentRegister() {
    const navigate = useNavigate();
    const [success, setSuccess] = useState(false);

    const [form, setForm] = useState({
        fullName: "",
        address: "",
        phone: "",
        email: "",
        password: "",
        ssc: "",
        hsc: "",
        bachelor: "",
        lastQualification: "",
        targetCourse: "",
        targetCountry: "",
        intake: "",
        additionalInfo: ""
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const payload = {
            name: form.fullName,
            email: form.email,
            password: form.password,
            role: "student",

            fullName: form.fullName,
            address: form.address,
            phone: form.phone,

            ssc: form.ssc,
            hsc: form.hsc,
            bachelor: form.bachelor,
            lastQualification: form.lastQualification,

            targetCourse: form.targetCourse,
            targetCountry: form.targetCountry,
            intake: form.intake,

            additionalInfo: form.additionalInfo
        };

        try {
            await axios.post("http://localhost:5000/api/auth/register", payload);

            setSuccess(true);

            setTimeout(() => {
                navigate("/login");
            }, 1200);

        } catch (err) {
            console.log(err);
            alert("Registration failed");
        }
    };
    if (success) {
        return (
            <div className="auth-page">
                <div className="success-box">
                    <div className="success-icon">✓</div>
                    <h2>Registration Successful</h2>
                    <p>Redirecting to login...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="auth-page">

            <div className="register-topbar">

                <div className="register-brand">
                    <img src={logo} alt="Logo" className="register-logo" />
                    <span>Edu.ProvatSoft</span>
                </div>

                <button
                    type="button"
                    className="register-home-btn"
                    onClick={() => navigate("/")}
                >
                    ← Back to Home
                </button>

            </div>

            <form className="auth-form" onSubmit={handleSubmit}>

                <div className="brand-name">Edu.ProvatSoft</div>
                <h2 className="form-title">Student Registration</h2>
                <p className="sub-text">
                    Let’s build your future with Edu.ProvatSoft
                </p>

                <div className="auth-section-title">Personal Details</div>

                <input name="fullName" placeholder="Full Name" onChange={handleChange} required />
                <input name="address" placeholder="Address" onChange={handleChange} required />
                <input name="phone" placeholder="Phone Number" onChange={handleChange} required />
                <input name="email" placeholder="Email" type="email" onChange={handleChange} required />
                <input name="password" placeholder="Password" type="password" onChange={handleChange} required />

                <div className="auth-section-title">Academic Details</div>

                <input name="ssc" placeholder="SSC Department & Result" onChange={handleChange} />
                <input name="hsc" placeholder="HSC / Diploma Department & Result" onChange={handleChange} />
                <input name="bachelor" placeholder="Bachelor Course & Result (if any)" onChange={handleChange} />
                <input name="lastQualification" placeholder="Last Educational Qualification" onChange={handleChange} />

                <div className="auth-section-title">Study Preferences</div>

                <input name="targetCourse" placeholder="Target Course" onChange={handleChange} />
                <input name="targetCountry" placeholder="Target Country" onChange={handleChange} />
                <input name="intake" placeholder="Intake Month & Year" onChange={handleChange} />

                <div className="auth-section-title">Additional Information</div>

                <textarea
                    name="additionalInfo"
                    placeholder="Anything else we should know?"
                    onChange={handleChange}
                />
                <div className="terms-row">
                    <input
                        type="checkbox"
                        id="terms"
                        required
                    />

                    <label htmlFor="terms">
                        I agree to the Terms & Conditions and Privacy Policy
                    </label>
                </div>

                <button type="submit" className="auth-btn">
                    Register
                </button>

                <p className="bottom-text">
                    Already have an account?{" "}
                    <span onClick={() => navigate("/login")}>Login</span>
                </p>

            </form >
            <div className="register-footer">
                © 2025 Edu.ProvatSoft • All Rights Reserved
            </div>
        </div >
    );
}