import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../styles/applyUniversity.css";

export default function ApplyUniversity() {
    const { id } = useParams();
    const navigate = useNavigate();

    // Form states for tracking internal sections and terms confirmation
    const [currentStep, setCurrentStep] = useState("Review & Terms");
    const [isAgreed, setIsAgreed] = useState(false);

    // State placeholders meant to be bound to your backend/formik context later
    const [selectedCourse, setSelectedCourse] = useState("");
    const [profile, setProfile] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: ""
    });

    const steps = [
        "Profile", "Parents", "Address", "Identity",
        "Passport", "Academics", "Documents", "Review & Terms"
    ];

    const handleProceedToPayment = () => {
        if (!isAgreed) return;

        // Exact preservation of your application router navigation rules
        navigate(`/student/application/${id}/payment`, {
            state: {
                selectedCourse,
                profile
            }
        });
    };

    return (
        <div className="portal-container">

            {/* Sticky Navigation Stepper Header */}
            <div className="stepper-sticky-wrapper">
                <div className="stepper-inner">
                    {steps.map((step, idx) => {
                        const isActive = step === currentStep;
                        const isCompleted = steps.indexOf(currentStep) > idx;
                        return (
                            <div key={step} className={`step-item ${isActive ? "active" : ""} ${isCompleted ? "completed" : ""}`} onClick={() => setCurrentStep(step)}>
                                <div className="step-node">
                                    {isCompleted ? "✓" : idx + 1}
                                </div>
                                <span className="step-label">{step}</span>
                                {idx < steps.length - 1 && <div className="step-line" />}
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Main Multi-Card Content Wrapper */}
            <div className="form-content-wrapper">

                {/* SECTION 1: Selected University & Course */}
                <section className="form-section-card">
                    <div className="card-header">
                        <div className="card-icon-frame">🏫</div>
                        <h3>Selected University & Course</h3>
                    </div>
                    <div className="form-grid-three">
                        <div className="input-field-group">
                            <label>University Name</label>
                            <input type="text" placeholder="Enter target university institution" />
                        </div>
                        <div className="input-field-group">
                            <label>Course</label>
                            <input type="text" placeholder="e.g., BSc Computer Science & AI" value={selectedCourse} onChange={(e) => setSelectedCourse(e.target.value)} />
                        </div>
                        <div className="input-field-group">
                            <label>Specialization</label>
                            <input type="text" placeholder="Enter technical field track" />
                        </div>
                        <div className="input-field-group">
                            <label>Admission Session</label>
                            <input type="text" placeholder="e.g., Fall 2026 / Academic Session" />
                        </div>
                        <div className="input-field-group">
                            <label>Program Duration</label>
                            <input type="text" placeholder="e.g., 4 Years" />
                        </div>
                        <div className="input-field-group">
                            <label>Application Type</label>
                            <input type="text" placeholder="e.g., Regular / International" />
                        </div>
                    </div>
                    <button type="button" className="btn-save-continue">Save & Continue</button>
                </section>

                {/* SECTION 2: Personal Information */}
                <section className="form-section-card">
                    <div className="card-header">
                        <div className="card-icon-frame">👤</div>
                        <h3>Personal Information</h3>
                    </div>
                    <div className="form-grid-three">
                        <div className="input-field-group">
                            <label>First Name</label>
                            <input type="text" placeholder="First Name" value={profile.firstName} onChange={(e) => setProfile({ ...profile, firstName: e.target.value })} />
                        </div>
                        <div className="input-field-group">
                            <label>Last Name</label>
                            <input type="text" placeholder="Last Name" value={profile.lastName} onChange={(e) => setProfile({ ...profile, lastName: e.target.value })} />
                        </div>
                        <div className="input-field-group">
                            <label>Gender</label>
                            <select defaultValue="">
                                <option value="" disabled>Select Gender</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="other">Other</option>
                            </select>
                        </div>
                        <div className="input-field-group">
                            <label>Date of Birth</label>
                            <input type="date" />
                        </div>
                        <div className="input-field-group">
                            <label>Email Address</label>
                            <input type="email" placeholder="student@example.com" value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} />
                        </div>
                        <div className="input-field-group">
                            <label>Country Code</label>
                            <input type="text" placeholder="+91" />
                        </div>
                        <div className="input-field-group">
                            <label>Contact Number</label>
                            <input type="tel" placeholder="Phone Number" value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} />
                        </div>
                        <div className="input-field-group">
                            <label>Origin Country</label>
                            <input type="text" placeholder="Country of origin" />
                        </div>
                        <div className="input-field-group">
                            <label>Marital Status</label>
                            <select defaultValue="">
                                <option value="" disabled>Select Status</option>
                                <option value="single">Single</option>
                                <option value="married">Married</option>
                            </select>
                        </div>
                    </div>
                    <button type="button" className="btn-save-continue">Save & Continue</button>
                </section>

                {/* SECTION 3: Parents / Guardian */}
                <section className="form-section-card">
                    <div className="card-header">
                        <div className="card-icon-frame">👥</div>
                        <h3>Parents / Guardian Details</h3>
                    </div>
                    <div className="form-grid-three">
                        <div className="input-field-group">
                            <label>Father Name</label>
                            <input type="text" placeholder="Father's full name" />
                        </div>
                        <div className="input-field-group">
                            <label>Father Phone</label>
                            <input type="tel" placeholder="Father's contact link" />
                        </div>
                        <div className="input-field-group">
                            <label>Father Occupation</label>
                            <input type="text" placeholder="Father's professional activity" />
                        </div>
                        <div className="input-field-group">
                            <label>Mother Name</label>
                            <input type="text" placeholder="Mother's full name" />
                        </div>
                        <div className="input-field-group">
                            <label>Mother Phone</label>
                            <input type="tel" placeholder="Mother's contact link" />
                        </div>
                        <div className="input-field-group">
                            <label>Mother Occupation</label>
                            <input type="text" placeholder="Mother's professional activity" />
                        </div>
                        <div className="input-field-group">
                            <label>Guardian Name</label>
                            <input type="text" placeholder="Alternative guardian name" />
                        </div>
                        <div className="input-field-group">
                            <label>Guardian Phone</label>
                            <input type="tel" placeholder="Guardian phone link" />
                        </div>
                    </div>
                    <button type="button" className="btn-save-continue">Save & Continue</button>
                </section>

                {/* SECTION 4: Address */}
                <section className="form-section-card">
                    <div className="card-header">
                        <div className="card-icon-frame">📍</div>
                        <h3>Address Information</h3>
                    </div>
                    <div className="form-grid-three">
                        <div className="input-field-group">
                            <label>Country</label>
                            <input type="text" placeholder="Current residential country" />
                        </div>
                        <div className="input-field-group">
                            <label>State</label>
                            <input type="text" placeholder="State/Province region" />
                        </div>
                        <div className="input-field-group">
                            <label>City</label>
                            <input type="text" placeholder="City locality" />
                        </div>
                        <div className="input-field-group">
                            <label>Postal Code</label>
                            <input type="text" placeholder="ZIP / Postal code area" />
                        </div>
                        <div className="input-field-group span-full-width">
                            <label>Full Address</label>
                            <textarea placeholder="Enter precise line address parameters structural elements..." rows="3"></textarea>
                        </div>
                    </div>
                    <button type="button" className="btn-save-continue">Save & Continue</button>
                </section>

                {/* SECTION 5: Identity */}
                <section className="form-section-card">
                    <div className="card-header">
                        <div className="card-icon-frame">🪪</div>
                        <h3>Identity Validation</h3>
                    </div>
                    <div className="form-grid-three">
                        <div className="input-field-group">
                            <label>National ID String Number</label>
                            <input type="text" placeholder="Enter identification parameters string" />
                        </div>
                        <div className="input-field-group">
                            <label>Nationality</label>
                            <input type="text" placeholder="Declared core nationality" />
                        </div>
                        <div className="input-field-group">
                            <label>Citizenship Country</label>
                            <input type="text" placeholder="Country issuing status" />
                        </div>
                        <div className="input-field-group">
                            <label>Dual Citizenship</label>
                            <select defaultValue="">
                                <option value="" disabled>Select choice</option>
                                <option value="yes">Yes</option>
                                <option value="no">No</option>
                            </select>
                        </div>
                        <div className="input-field-group">
                            <label>Second Citizenship</label>
                            <input type="text" placeholder="If yes, provide country target" />
                        </div>
                    </div>
                    <button type="button" className="btn-save-continue">Save & Continue</button>
                </section>

                {/* SECTION 6: Passport Details */}
                <section className="form-section-card">
                    <div className="card-header">
                        <div className="card-icon-frame">🛂</div>
                        <h3>Passport Details</h3>
                    </div>
                    <div className="form-grid-three">
                        <div className="input-field-group">
                            <label>Passport Name</label>
                            <input type="text" placeholder="Full name specified on document" />
                        </div>
                        <div className="input-field-group">
                            <label>Passport Number</label>
                            <input type="text" placeholder="Passport document string" />
                        </div>
                        <div className="input-field-group">
                            <label>Issuing Authority</label>
                            <input type="text" placeholder="Government branch or office authority" />
                        </div>
                        <div className="input-field-group">
                            <label>Place of Issue</label>
                            <input type="text" placeholder="Location passport context creation" />
                        </div>
                        <div className="input-field-group">
                            <label>Issuing Country</label>
                            <input type="text" placeholder="Country variant label" />
                        </div>
                        <div className="input-field-group">
                            <label>Issue Date</label>
                            <input type="date" />
                        </div>
                        <div className="input-field-group">
                            <label>Expiry Date</label>
                            <input type="date" />
                        </div>
                        <div className="input-field-group">
                            <label>Another Passport (Yes/No)</label>
                            <select defaultValue="">
                                <option value="" disabled>Select option state</option>
                                <option value="yes">Yes</option>
                                <option value="no">No</option>
                            </select>
                        </div>
                    </div>
                    <button type="button" className="btn-save-continue">Save & Continue</button>
                </section>

                {/* SECTION 7: Academic Details */}
                <section className="form-section-card">
                    <div className="card-header">
                        <div className="card-icon-frame">🎓</div>
                        <h3>Academic Records</h3>
                    </div>
                    <div className="form-grid-three">
                        <div className="input-field-group">
                            <label>10th School Name</label>
                            <input type="text" placeholder="High school facility tracking institutional name" />
                        </div>
                        <div className="input-field-group">
                            <label>10th Board</label>
                            <input type="text" placeholder="Examination board entity type" />
                        </div>
                        <div className="input-field-group">
                            <label>10th Percentage / CGPA</label>
                            <input type="text" placeholder="Score index percentage achieved" />
                        </div>
                        <div className="input-field-group">
                            <label>12th School Name</label>
                            <input type="text" placeholder="Higher secondary structure educational facility" />
                        </div>
                        <div className="input-field-group">
                            <label>12th Board</label>
                            <input type="text" placeholder="Examination board entity classification" />
                        </div>
                        <div className="input-field-group">
                            <label>12th Percentage / CGPA</label>
                            <input type="text" placeholder="Score tracking indicator percentage achieved" />
                        </div>
                        <div className="input-field-group span-full-width">
                            <label>Preferred Course Designation Context</label>
                            <input type="text" placeholder="Enter specific academic line choice preferences description" />
                        </div>
                    </div>
                    <button type="button" className="btn-save-continue">Save & Continue</button>
                </section>

                {/* SECTION 8: Documents Upload */}
                <section className="form-section-card">
                    <div className="card-header">
                        <div className="card-icon-frame">📁</div>
                        <h3>Required Verification Documents</h3>
                    </div>
                    <div className="document-upload-matrix">
                        {["Passport", "Identity Proof", "10th Marksheet", "12th Marksheet", "Degree Certificate", "Resume / CV"].map(doc => (
                            <div key={doc} className="upload-container-slot">
                                <div className="upload-meta">
                                    <span className="upload-icon-label">📄</span>
                                    <span className="upload-doc-title">{doc}</span>
                                </div>
                                <label className="custom-file-trigger">
                                    <span>Upload File</span>
                                    <input type="file" style={{ display: 'none' }} />
                                </label>
                            </div>
                        ))}
                    </div>
                    <button type="button" className="btn-save-continue">Save & Continue</button>
                </section>

                {/* FINAL SECTION: Review, Legal Declaration & Core Execution Trigger Route */}
                <section className="form-section-card review-final-block">
                    <div className="card-header">
                        <div className="card-icon-frame">📝</div>
                        <h3>Review & Declaration</h3>
                    </div>

                    <div className="review-preview-notice-board">
                        <h4>Application Pre-Submission Validation Review</h4>
                        <p>Please double-check all sections before accepting. Verify that your personal bio matching fields, academic scores percentage matrix data structure references, and uploaded document proofs are completely legible and authentic.</p>
                    </div>

                    <div className="legal-terms-scroller-box">
                        <h5>University Admissions Legal Policy & Statements Accord</h5>
                        <ul>
                            <li><strong>Applicant Declaration:</strong> I hereby certify that all information submitted in this active university admission intake file is comprehensive, factually flawless, and structurally accurate.</li>
                            <li><strong>Privacy Notice:</strong> Data provided will be collected, securely vaulted, and utilized by university verification systems exclusively within student lifecycle administration protocols.</li>
                            <li><strong>University Verification Statement:</strong> The university reserves complete structural authority to execute background validation audits directly via third-party regulatory channels.</li>
                            <li><strong>Fee Acknowledgement:</strong> Submission processing fees are bound to immutable policy, non-refundable, and non-transferable regardless of ultimate enrollment outcomes.</li>
                            <li><strong>Document Authenticity Declaration:</strong> Forgery, manipulation, or misrepresentation of credentials found within transcripts or passport blocks will prompt immediate system cancellation.</li>
                            <li><strong>Admission Policy Acceptance:</strong> I agree to conform to the statutory rules, behavioral codes, and institutional bylaws specified by the academic senate framework.</li>
                            <li><strong>Data Processing Consent:</strong> Authorization is granted to parse, transmit, and aggregate form data elements globally across secure institutional networks.</li>
                        </ul>
                    </div>

                    <div className="checkbox-agreement-line">
                        <input type="checkbox" id="termsAgreementCheckbox" checked={isAgreed} onChange={(e) => setIsAgreed(e.target.checked)} />
                        <label htmlFor="termsAgreementCheckbox">I have read and agree to the Terms & Conditions.</label>
                    </div>

                    {isAgreed && (
                        <button type="button" className="btn-proceed-payment" onClick={handleProceedToPayment}>
                            Proceed to Payment &nbsp; →
                        </button>
                    )}
                </section>

            </div>
        </div>
    );
}