import { useState } from "react";
import "./../styles/studentProfile.css";
export default function StudentProfile() {
    const [isProfileCompleted, setIsProfileCompleted] = useState(false);
    const [isEditing, setIsEditing] = useState(true);
    const [currentStep, setCurrentStep] = useState(1);

    const countries = [
        "India",
        "United States",
        "Canada",
        "Australia",
        "United Kingdom",
        "Germany",
        "Myanmar",
        "Singapore",
        "UAE",
    ];

    const countryCodes = [
        "+91",
        "+1",
        "+44",
        "+61",
        "+65",
        "+95",
        "+971",
    ];

    const [profile, setProfile] = useState({
        // Basic
        firstName: "",
        lastName: "",
        gender: "",
        dob: "",
        email: "",
        originCountry: "",
        countryCode: "+91",
        contactNumber: "",
        maritalStatus: "",

        // Parents
        fatherName: "",
        fatherPhone: "",
        fatherOccupation: "",
        motherName: "",
        motherPhone: "",
        motherOccupation: "",
        guardianName: "",
        guardianPhone: "",

        // Address
        country: "",
        state: "",
        city: "",
        postalCode: "",
        address: "",

        // Identity
        aadhaarNumber: "",
        nationality: "",
        citizenshipCountry: "",
        dualCitizenship: "No",
        secondCitizenship: "",

        // Passport
        passportName: "",
        passportNumber: "",
        issuingAuthority: "",
        placeOfIssue: "",
        issuingCountry: "",
        issueDate: "",
        expiryDate: "",
        anotherPassport: "No",

        // Academics
        tenthSchool: "",
        tenthBoard: "",
        tenthPercentage: "",
        twelfthSchool: "",
        twelfthBoard: "",
        twelfthPercentage: "",
        preferredCourse: "",

        // Documents
        passportDoc: null,
        aadhaarDoc: null,
        tenthMarksheet: null,
        twelfthMarksheet: null,
        degreeCertificate: null,
        resume: null,
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setProfile((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleFileChange = (e) => {
        const { name, files } = e.target;

        setProfile((prev) => ({
            ...prev,
            [name]: files[0],
        }));
    };

    const totalFields = Object.keys(profile).length;

    const filledFields = Object.values(profile).filter(
        (value) =>
            value !== "" &&
            value !== null &&
            value !== undefined
    ).length;

    const completionPercent = Math.round(
        (filledFields / totalFields) * 100
    );

    const nextStep = () => {
        if (currentStep < 7) {
            setCurrentStep(currentStep + 1);
        }
    };

    const prevStep = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handleSubmit = () => {
        setIsProfileCompleted(true);
        setIsEditing(false);

        console.log(profile);
        alert("Profile Completed Successfully!");
    };

    const renderStep = () => {
        switch (currentStep) {

            case 1:
                return (
                    <>
                        <h3>Basic Information</h3>

                        <div className="form-grid">

                            <input
                                type="text"
                                name="firstName"
                                placeholder="First Name"
                                value={profile.firstName}
                                onChange={handleChange}
                            />

                            <input
                                type="text"
                                name="lastName"
                                placeholder="Last Name"
                                value={profile.lastName}
                                onChange={handleChange}
                            />

                            <select
                                name="gender"
                                value={profile.gender}
                                onChange={handleChange}
                            >
                                <option value="">
                                    Select Gender
                                </option>
                                <option>Male</option>
                                <option>Female</option>
                                <option>Other</option>
                            </select>

                            <input
                                type="date"
                                name="dob"
                                value={profile.dob}
                                onChange={handleChange}
                            />

                            <input
                                type="email"
                                name="email"
                                placeholder="Email Address"
                                value={profile.email}
                                onChange={handleChange}
                            />

                            <select
                                name="originCountry"
                                value={profile.originCountry}
                                onChange={handleChange}
                            >
                                <option value="">
                                    Origin Country
                                </option>

                                {countries.map((country) => (
                                    <option key={country}>
                                        {country}
                                    </option>
                                ))}
                            </select>

                            <select
                                name="countryCode"
                                value={profile.countryCode}
                                onChange={handleChange}
                            >
                                {countryCodes.map((code) => (
                                    <option key={code}>
                                        {code}
                                    </option>
                                ))}
                            </select>

                            <input
                                type="tel"
                                name="contactNumber"
                                placeholder="Contact Number"
                                value={profile.contactNumber}
                                onChange={handleChange}
                            />

                            <select
                                name="maritalStatus"
                                value={profile.maritalStatus}
                                onChange={handleChange}
                            >
                                <option value="">
                                    Marital Status
                                </option>

                                <option>Unmarried</option>
                                <option>Married</option>
                            </select>
                        </div>
                    </>
                );

            case 2:
                return (
                    <>
                        <h3>Parents Information</h3>

                        <div className="form-grid">

                            <input
                                name="fatherName"
                                placeholder="Father Name"
                                value={profile.fatherName}
                                onChange={handleChange}
                            />

                            <input
                                name="fatherPhone"
                                placeholder="Father Phone"
                                value={profile.fatherPhone}
                                onChange={handleChange}
                            />

                            <input
                                name="fatherOccupation"
                                placeholder="Father Occupation"
                                value={profile.fatherOccupation}
                                onChange={handleChange}
                            />

                            <input
                                name="motherName"
                                placeholder="Mother Name"
                                value={profile.motherName}
                                onChange={handleChange}
                            />

                            <input
                                name="motherPhone"
                                placeholder="Mother Phone"
                                value={profile.motherPhone}
                                onChange={handleChange}
                            />

                            <input
                                name="motherOccupation"
                                placeholder="Mother Occupation"
                                value={profile.motherOccupation}
                                onChange={handleChange}
                            />

                            <input
                                name="guardianName"
                                placeholder="Guardian Name (Optional)"
                                value={profile.guardianName}
                                onChange={handleChange}
                            />

                            <input
                                name="guardianPhone"
                                placeholder="Guardian Phone (Optional)"
                                value={profile.guardianPhone}
                                onChange={handleChange}
                            />

                        </div>
                    </>
                );

            case 3:
                return (
                    <>
                        <h3>Address Information</h3>

                        <div className="form-grid">

                            <select
                                name="country"
                                value={profile.country}
                                onChange={handleChange}
                            >
                                <option value="">
                                    Select Country
                                </option>

                                {countries.map((country) => (
                                    <option key={country}>
                                        {country}
                                    </option>
                                ))}
                            </select>

                            <input
                                name="state"
                                placeholder="State / Province"
                                value={profile.state}
                                onChange={handleChange}
                            />

                            <input
                                name="city"
                                placeholder="City / Town"
                                value={profile.city}
                                onChange={handleChange}
                            />

                            <input
                                name="postalCode"
                                placeholder="Zip / Postal Code"
                                value={profile.postalCode}
                                onChange={handleChange}
                            />

                            <textarea
                                name="address"
                                placeholder="Full Residential Address"
                                value={profile.address}
                                onChange={handleChange}
                                rows={4}
                            />

                        </div>
                    </>
                );
            case 4:
                return (
                    <>
                        <h3>Identity & Citizenship</h3>

                        <div className="form-grid">

                            <input
                                name="aadhaarNumber"
                                placeholder="Identity Number (Aadhaar / National ID)"
                                value={profile.aadhaarNumber}
                                onChange={handleChange}
                            />

                            <input
                                name="nationality"
                                placeholder="Nationality"
                                value={profile.nationality}
                                onChange={handleChange}
                            />

                            <select
                                name="citizenshipCountry"
                                value={profile.citizenshipCountry}
                                onChange={handleChange}
                            >
                                <option value="">
                                    Citizenship Country
                                </option>

                                {countries.map((country) => (
                                    <option key={country}>
                                        {country}
                                    </option>
                                ))}
                            </select>

                            <select
                                name="dualCitizenship"
                                value={profile.dualCitizenship}
                                onChange={handleChange}
                            >
                                <option>No</option>
                                <option>Yes</option>
                            </select>

                            {profile.dualCitizenship === "Yes" && (
                                <select
                                    name="secondCitizenship"
                                    value={profile.secondCitizenship}
                                    onChange={handleChange}
                                >
                                    <option value="">
                                        Second Citizenship Country
                                    </option>

                                    {countries.map((country) => (
                                        <option key={country}>
                                            {country}
                                        </option>
                                    ))}
                                </select>
                            )}

                        </div>
                    </>
                );

            case 5:
                return (
                    <>
                        <h3>Passport Information</h3>

                        <div className="form-grid">

                            <input
                                name="passportName"
                                placeholder="Full Name (As Passport)"
                                value={profile.passportName}
                                onChange={handleChange}
                            />

                            <input
                                name="passportNumber"
                                placeholder="Passport Number"
                                value={profile.passportNumber}
                                onChange={handleChange}
                            />

                            <input
                                name="issuingAuthority"
                                placeholder="Issuing Authority"
                                value={profile.issuingAuthority}
                                onChange={handleChange}
                            />

                            <input
                                name="placeOfIssue"
                                placeholder="Place Of Issue"
                                value={profile.placeOfIssue}
                                onChange={handleChange}
                            />

                            <select
                                name="issuingCountry"
                                value={profile.issuingCountry}
                                onChange={handleChange}
                            >
                                <option value="">
                                    Issuing Country
                                </option>

                                {countries.map((country) => (
                                    <option key={country}>
                                        {country}
                                    </option>
                                ))}
                            </select>

                            <input
                                type="date"
                                name="issueDate"
                                value={profile.issueDate}
                                onChange={handleChange}
                            />

                            <input
                                type="date"
                                name="expiryDate"
                                value={profile.expiryDate}
                                onChange={handleChange}
                            />

                            <select
                                name="anotherPassport"
                                value={profile.anotherPassport}
                                onChange={handleChange}
                            >
                                <option>No</option>
                                <option>Yes</option>
                            </select>

                        </div>
                    </>
                );

            case 6:
                return (
                    <>
                        <h3>Academic Information</h3>

                        <div className="form-grid">

                            <input
                                name="tenthSchool"
                                placeholder="10th School Name"
                                value={profile.tenthSchool}
                                onChange={handleChange}
                            />

                            <input
                                name="tenthBoard"
                                placeholder="10th Board"
                                value={profile.tenthBoard}
                                onChange={handleChange}
                            />

                            <input
                                name="tenthPercentage"
                                placeholder="10th Percentage / CGPA"
                                value={profile.tenthPercentage}
                                onChange={handleChange}
                            />

                            <input
                                name="twelfthSchool"
                                placeholder="12th School Name"
                                value={profile.twelfthSchool}
                                onChange={handleChange}
                            />

                            <input
                                name="twelfthBoard"
                                placeholder="12th Board"
                                value={profile.twelfthBoard}
                                onChange={handleChange}
                            />

                            <input
                                name="twelfthPercentage"
                                placeholder="12th Percentage / CGPA"
                                value={profile.twelfthPercentage}
                                onChange={handleChange}
                            />

                            <input
                                name="preferredCourse"
                                placeholder="Preferred Course"
                                value={profile.preferredCourse}
                                onChange={handleChange}
                            />

                        </div>
                    </>
                );

            case 7:
                return (
                    <>
                        <h3>Documents Upload</h3>

                        <div className="form-grid">

                            <div className="upload-card">
                                <label>Passport</label>
                                <input
                                    type="file"
                                    name="passportDoc"
                                    onChange={handleFileChange}
                                />
                            </div>

                            <div className="upload-card">
                                <label>Aadhaar Card</label>
                                <input
                                    type="file"
                                    name="aadhaarDoc"
                                    onChange={handleFileChange}
                                />
                            </div>

                            <div className="upload-card">
                                <label>10th Marksheet</label>
                                <input
                                    type="file"
                                    name="tenthMarksheet"
                                    onChange={handleFileChange}
                                />
                            </div>

                            <div className="upload-card">
                                <label>12th Marksheet</label>
                                <input
                                    type="file"
                                    name="twelfthMarksheet"
                                    onChange={handleFileChange}
                                />
                            </div>

                            <div className="upload-card">
                                <label>Degree Certificate</label>
                                <input
                                    type="file"
                                    name="degreeCertificate"
                                    onChange={handleFileChange}
                                />
                            </div>

                            <div className="upload-card">
                                <label>Resume / CV</label>
                                <input
                                    type="file"
                                    name="resume"
                                    onChange={handleFileChange}
                                />
                            </div>

                        </div>
                    </>
                );

            default:
                return null;
        }
    };
    if (isProfileCompleted && !isEditing) {
        return (
            <div className="profile-page">

                <div className="profile-header">
                    <h2>👤 My Profile</h2>

                    <button
                        className="edit-btn"
                        onClick={() => setIsEditing(true)}
                    >
                        Edit Profile
                    </button>
                </div>

                <div className="overview-grid">

                    <div className="overview-card">
                        <h3>Basic Information</h3>
                        <p>{profile.firstName} {profile.lastName}</p>
                        <p>{profile.email}</p>
                        <p>{profile.contactNumber}</p>
                    </div>

                    <div className="overview-card">
                        <h3>Parents Information</h3>
                        <p>Father: {profile.fatherName}</p>
                        <p>Mother: {profile.motherName}</p>
                    </div>

                    <div className="overview-card">
                        <h3>Address</h3>
                        <p>{profile.address}</p>
                        <p>{profile.city}</p>
                        <p>{profile.country}</p>
                    </div>

                    <div className="overview-card">
                        <h3>Passport</h3>
                        <p>{profile.passportNumber}</p>
                        <p>{profile.issuingCountry}</p>
                    </div>

                    <div className="overview-card">
                        <h3>Academics</h3>
                        <p>10th: {profile.tenthPercentage}</p>
                        <p>12th: {profile.twelfthPercentage}</p>
                    </div>

                </div>
            </div>
        );
    }
    return (
        <div className="profile-page">

            <h2>Complete Your Profile</h2>

            <div className="progress-card">

                <div className="progress-top">
                    <span>Profile Completion</span>
                    <span>{completionPercent}%</span>
                </div>

                <div className="progress-bar">
                    <div
                        className="progress-fill"
                        style={{
                            width: `${completionPercent}%`,
                        }}
                    />
                </div>

            </div>

            <div className="wizard-card">

                <div className="step-header">
                    Step {currentStep} of 7
                </div>

                {renderStep()}

                <div className="wizard-actions">

                    {currentStep > 1 && (
                        <button
                            className="secondary-btn"
                            onClick={prevStep}
                        >
                            Previous
                        </button>
                    )}

                    {currentStep < 7 ? (
                        <button
                            className="primary-btn"
                            onClick={nextStep}
                        >
                            Continue
                        </button>
                    ) : (
                        <button
                            className="primary-btn"
                            onClick={handleSubmit}
                        >
                            Submit Profile
                        </button>
                    )}

                </div>

            </div>

        </div>
    );
}