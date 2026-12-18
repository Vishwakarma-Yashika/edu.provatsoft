import React, { useState } from "react";
import Navbar from "../components/Navbar";
import "../styles/auth.css";

const initialState = {
    instituteName: "",
    state: "",
    district: "",
    city: "",
    pincode: "",
    approvalAuthority: "",
    aisheCode: "",
    instituteType: "",
    website: "",
    nirfRank: "",
    complianceName: "",
    designation: "",
    email: "",
    phone: "",
};

export default function InstituteRegistration() {
    const [formData, setFormData] = useState(initialState);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Institute Registration Data:", formData);
    };

    return (
        <>
            <Navbar />

            <div className="auth-container">
                <div className="auth-box">

                    <h2>Institute Registration</h2>

                    <form onSubmit={handleSubmit}>

                        {/* ================= INSTITUTE DETAILS ================= */}
                        <h3>Institution Details</h3>

                        <div className="form-row">
                            <input
                                name="instituteName"
                                placeholder="Name of Institute"
                                onChange={handleChange}
                            />

                            <input
                                name="city"
                                placeholder="City"
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-row">
                            <input
                                name="district"
                                placeholder="District"
                                onChange={handleChange}
                            />

                            <input
                                name="pincode"
                                placeholder="Pincode / ZIP Code"
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-row">
                            <select
                                name="state"
                                onChange={handleChange}
                            >
                                <option value="">Select State / UT</option>

                                {/* States */}
                                <option>Andhra Pradesh</option>
                                <option>Arunachal Pradesh</option>
                                <option>Assam</option>
                                <option>Bihar</option>
                                <option>Chhattisgarh</option>
                                <option>Goa</option>
                                <option>Gujarat</option>
                                <option>Haryana</option>
                                <option>Himachal Pradesh</option>
                                <option>Jharkhand</option>
                                <option>Karnataka</option>
                                <option>Kerala</option>
                                <option>Madhya Pradesh</option>
                                <option>Maharashtra</option>
                                <option>Manipur</option>
                                <option>Meghalaya</option>
                                <option>Mizoram</option>
                                <option>Nagaland</option>
                                <option>Odisha</option>
                                <option>Punjab</option>
                                <option>Rajasthan</option>
                                <option>Sikkim</option>
                                <option>Tamil Nadu</option>
                                <option>Telangana</option>
                                <option>Tripura</option>
                                <option>Uttar Pradesh</option>
                                <option>Uttarakhand</option>
                                <option>West Bengal</option>

                                {/* Union Territories */}
                                <option>Andaman and Nicobar Islands</option>
                                <option>Chandigarh</option>
                                <option>Dadra and Nagar Haveli and Daman and Diu</option>
                                <option>Delhi (NCT)</option>
                                <option>Jammu and Kashmir</option>
                                <option>Ladakh</option>
                                <option>Lakshadweep</option>
                                <option>Puducherry</option>
                            </select>

                            <select
                                name="approvalAuthority"
                                onChange={handleChange}
                            >
                                <option value="">Approval Authority</option>
                                <option>UGC</option>
                                <option>AICTE</option>
                                <option>NAAC</option>
                                <option>NIRF</option>
                                <option>MCI</option>
                                <option>PCI</option>
                            </select>
                        </div>

                        <div className="form-row">
                            <input
                                name="aisheCode"
                                placeholder="AISHE Code"
                                onChange={handleChange}
                            />

                            <select
                                name="instituteType"
                                onChange={handleChange}
                            >
                                <option value="">Institute Type</option>
                                <option>Private</option>
                                <option>Public</option>
                            </select>
                        </div>

                        <div className="full-width-field">
                            <input
                                name="website"
                                placeholder="Institute Website Link"
                                onChange={handleChange}
                            />
                        </div>

                        <div className="full-width-field">
                            <input
                                name="nirfRank"
                                placeholder="NIRF Ranking (optional)"
                                onChange={handleChange}
                            />
                        </div>

                        {/* ================= COMPLIANCE ================= */}
                        <h3>Compliance / University Admin Details</h3>

                        <div className="form-row">
                            <input
                                name="complianceName"
                                placeholder="Full Name"
                                onChange={handleChange}
                            />

                            <input
                                name="designation"
                                placeholder="Designation"
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-row">
                            <input
                                name="email"
                                placeholder="Email"
                                type="email"
                                onChange={handleChange}
                            />

                            <input
                                name="phone"
                                placeholder="Phone Number"
                                onChange={handleChange}
                            />
                        </div>

                        <button type="submit">
                            Register Institute
                        </button>

                    </form>
                </div>
            </div>
        </>
    );
}