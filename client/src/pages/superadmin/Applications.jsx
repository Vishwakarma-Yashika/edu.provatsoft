import React, { useState, useEffect } from 'react';

const styles = {
    container: {
        padding: '30px',
        backgroundColor: '#F8FAFB',
        minHeight: '100vh',
        fontFamily: '"Inter", sans-serif',
        color: '#112D32'
    },
    header: {
        marginBottom: '30px'
    },
    title: {
        fontSize: '28px',
        fontWeight: '700',
        color: '#112D32',
        margin: '0 0 5px 0'
    },
    subtitle: {
        fontSize: '14px',
        color: '#4F4A41',
        margin: 0
    },
    analyticsGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(5, 1fr)',
        gap: '20px',
        marginBottom: '30px'
    },
    card: {
        backgroundColor: '#FFFFFF',
        padding: '20px',
        borderRadius: '12px',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        transition: 'transform 0.2s'
    },
    cardTitle: {
        fontSize: '12px',
        textTransform: 'uppercase',
        color: '#4F4A41',
        marginBottom: '10px',
        fontWeight: '600'
    },
    cardValue: {
        fontSize: '24px',
        fontWeight: '700',
        color: '#254E58'
    },
    filters: {
        backgroundColor: '#FFFFFF',
        padding: '20px',
        borderRadius: '12px',
        display: 'flex',
        gap: '15px',
        marginBottom: '20px',
        alignItems: 'center',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
    },
    input: {
        padding: '10px',
        borderRadius: '6px',
        border: '1px solid #E0E0E0',
        fontSize: '14px'
    },
    table: {
        width: '100%',
        borderCollapse: 'collapse',
        backgroundColor: '#FFFFFF',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
    },
    th: {
        padding: '15px',
        textAlign: 'left',
        backgroundColor: '#F8FAFB',
        color: '#254E58',
        fontWeight: '600',
        fontSize: '14px'
    },
    td: {
        padding: '15px',
        borderBottom: '1px solid #F0F0F0',
        fontSize: '14px'
    },
    badge: (status) => ({
        padding: '5px 10px',
        borderRadius: '20px',
        fontSize: '12px',
        fontWeight: '600',
        backgroundColor: status === 'Approved' || status === 'Accepted' ? '#E8F5E9' :
            status === 'Rejected' ? '#FFEBEE' : '#FFF3E0',
        color: status === 'Approved' || status === 'Accepted' ? '#2E7D32' :
            status === 'Rejected' ? '#C62828' : '#EF6C00'
    }),
    button: {
        padding: '8px 15px',
        borderRadius: '6px',
        border: 'none',
        backgroundColor: '#88BDBC',
        color: '#FFFFFF',
        cursor: 'pointer',
        fontWeight: '600'
    },
    modalOverlay: {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.5)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000
    },
    modal: {
        backgroundColor: '#FFFFFF',
        width: '85%',
        height: '90%',
        borderRadius: '12px',
        padding: '30px',
        overflowY: 'auto',
        position: 'relative'
    },
    closeCrossButton: {
        position: 'absolute',
        right: '25px',
        top: '25px',
        background: 'none',
        border: 'none',
        fontSize: '24px',
        fontWeight: '600',
        color: '#4F4A41',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '32px',
        height: '32px',
        borderRadius: '50%',
        transition: 'background-color 0.2s',
        outline: 'none'
    },
    documentCard: {
        padding: '15px',
        border: '1px solid #E0E0E0',
        borderRadius: '8px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '10px'
    },
    section: {
        marginBottom: '25px',
        paddingBottom: '15px',
        borderBottom: '1px solid #EEE'
    },
    sectionTitle: {
        fontSize: '18px',
        fontWeight: '700',
        color: '#254E58',
        marginBottom: '15px'
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '15px'
    },
    label: {
        fontSize: '12px',
        color: '#4F4A41',
        display: 'block',
        marginBottom: '5px'
    },
    value: {
        fontSize: '14px',
        fontWeight: '500',
        color: '#112D32'
    },
    textarea: {
        width: '100%',
        padding: '10px',
        borderRadius: '6px',
        border: '1px solid #E0E0E0',
        marginTop: '10px',
        minHeight: '80px'
    }
};

export default function Applications() {
    const [applications, setApplications] = useState([]);
    const [selectedApplication, setSelectedApplication] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate API Fetch
        const mockData = Array.from({ length: 10 }, (_, i) => ({
            applicationId: `APP-2026-${100 + i}`,
            student: { name: `Student ${i + 1}`, email: `student${i + 1}@example.com`, phone: '9876543210', gender: 'Male', dob: '2000-01-01', nationality: 'India', address: '123 Street, City' },
            parents: { father: 'John Doe', fatherPhone: '9000000000', fatherOcc: 'Engineer', mother: 'Jane Doe', motherPhone: '8000000000', motherOcc: 'Doctor' },
            academics: { tenthSchool: 'ABC High', tenthPerc: '90%', twelfthSchool: 'XYZ College', twelfthPerc: '85%', course: 'B.Tech CS' },
            passport: { number: 'P1234567', country: 'India', issueDate: '2020-01-01', expiryDate: '2030-01-01' },
            applicationDetails: { university: 'Global University', program: 'Computer Science', intake: 'Fall 2026', studyMode: 'Full-Time', remarks: 'Good profile.' },
            universityReview: { status: 'Accepted', reviewedBy: 'Admin A', date: '2026-06-10', remarks: 'Verified documents.' },
            superAdminReview: { status: 'Pending', remarks: '' },
            documents: ['Passport', 'Aadhaar Card', '10th Marksheet', '12th Marksheet', 'Degree Certificate', 'Resume']
        }));
        setApplications(mockData);
        setLoading(false);
    }, []);

    const handleUpdateStatus = (id, newStatus, remarks) => {
        setApplications(prev => prev.map(app =>
            app.applicationId === id ? { ...app, superAdminReview: { status: newStatus, remarks: remarks } } : app
        ));
        setIsModalOpen(false);
    };

    return (
        <div style={styles.container}>
            <header style={styles.header}>
                <h1 style={styles.title}>Applications Management</h1>
                <p style={styles.subtitle}>Monitor, review and manage all student university applications from one centralized platform.</p>
            </header>

            <section style={styles.analyticsGrid}>
                {[
                    { title: 'Total Applications', val: '150' },
                    { title: 'Pending Univ', val: '24' },
                    { title: 'Accepted', val: '80' },
                    { title: 'Rejected', val: '12' },
                    { title: 'Pending Super Admin', val: '34' }
                ].map((item, i) => (
                    <div key={i} style={styles.card}>
                        <div style={styles.cardTitle}>{item.title}</div>
                        <div style={styles.cardValue}>{item.val}</div>
                    </div>
                ))}
            </section>

            <section style={styles.filters}>
                <input style={styles.input} placeholder="Search Student Name" />
                <input style={styles.input} placeholder="Search ID" />
                <select style={styles.input}><option>All Universities</option></select>
                <select style={styles.input}><option>Univ Status</option></select>
                <select style={styles.input}><option>Super Admin Status</option></select>
                <button style={styles.button}>Export</button>
            </section>

            <table style={styles.table}>
                <thead>
                    <tr>
                        <th style={styles.th}>App ID</th>
                        <th style={styles.th}>Student Name</th>
                        <th style={styles.th}>University</th>
                        <th style={styles.th}>Program</th>
                        <th style={styles.th}>Uni Status</th>
                        <th style={styles.th}>Admin Status</th>
                        <th style={styles.th}>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {applications.map((app) => (
                        <tr key={app.applicationId}>
                            <td style={styles.td}>{app.applicationId}</td>
                            <td style={styles.td}>{app.student.name}</td>
                            <td style={styles.td}>{app.applicationDetails.university}</td>
                            <td style={styles.td}>{app.applicationDetails.program}</td>
                            <td style={styles.td}><span style={styles.badge(app.universityReview.status)}>{app.universityReview.status}</span></td>
                            <td style={styles.td}><span style={styles.badge(app.superAdminReview.status)}>{app.superAdminReview.status}</span></td>
                            <td style={styles.td}>
                                <button style={styles.button} onClick={() => { setSelectedApplication(app); setIsModalOpen(true); }}>View Details</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {isModalOpen && selectedApplication && (
                <div style={styles.modalOverlay}>
                    <div style={styles.modal}>
                        {/* Smooth and modern raw close cross icon element link mapping */}
                        <button
                            type="button"
                            style={styles.closeCrossButton}
                            onClick={() => setIsModalOpen(false)}
                            onMouseEnter={(e) => e.target.style.backgroundColor = '#F0F0F0'}
                            onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                            aria-label="Close Details Modal"
                        >
                            ✕
                        </button>

                        <h2 style={{ ...styles.sectionTitle, fontSize: '22px', borderBottom: '2px solid #254E58', paddingBottom: '10px' }}>
                            Application Review Profile: {selectedApplication.applicationId}
                        </h2>

                        <div style={styles.section}>
                            <h3 style={styles.sectionTitle}>1. Student Information</h3>
                            <div style={styles.grid}>
                                <div><span style={styles.label}>Full Name</span><span style={styles.value}>{selectedApplication.student.name}</span></div>
                                <div><span style={styles.label}>Email Address</span><span style={styles.value}>{selectedApplication.student.email}</span></div>
                                <div><span style={styles.label}>Phone Number</span><span style={styles.value}>{selectedApplication.student.phone}</span></div>
                                <div><span style={styles.label}>Gender</span><span style={styles.value}>{selectedApplication.student.gender}</span></div>
                                <div><span style={styles.label}>Date Of Birth</span><span style={styles.value}>{selectedApplication.student.dob}</span></div>
                                <div><span style={styles.label}>Nationality</span><span style={styles.value}>{selectedApplication.student.nationality}</span></div>
                                <div><span style={styles.label}>Address Route</span><span style={styles.value}>{selectedApplication.student.address}</span></div>
                            </div>
                        </div>

                        <div style={styles.section}>
                            <h3 style={styles.sectionTitle}>2. Parents Information</h3>
                            <div style={styles.grid}>
                                <div><span style={styles.label}>Father Name</span><span style={styles.value}>{selectedApplication.parents.father}</span></div>
                                <div><span style={styles.label}>Father Phone</span><span style={styles.value}>{selectedApplication.parents.fatherPhone}</span></div>
                                <div><span style={styles.label}>Father Occupation</span><span style={styles.value}>{selectedApplication.parents.fatherOcc}</span></div>
                                <div><span style={styles.label}>Mother Name</span><span style={styles.value}>{selectedApplication.parents.mother}</span></div>
                                <div><span style={styles.label}>Mother Phone</span><span style={styles.value}>{selectedApplication.parents.motherPhone}</span></div>
                                <div><span style={styles.label}>Mother Occupation</span><span style={styles.value}>{selectedApplication.parents.motherOcc}</span></div>
                            </div>
                        </div>

                        <div style={styles.section}>
                            <h3 style={styles.sectionTitle}>3. Academic Information</h3>
                            <div style={styles.grid}>
                                <div><span style={styles.label}>10th School</span><span style={styles.value}>{selectedApplication.academics.tenthSchool}</span></div>
                                <div><span style={styles.label}>10th Percentage</span><span style={styles.value}>{selectedApplication.academics.tenthPerc}</span></div>
                                <div><span style={styles.label}>12th School</span><span style={styles.value}>{selectedApplication.academics.twelfthSchool}</span></div>
                                <div><span style={styles.label}>12th Percentage</span><span style={styles.value}>{selectedApplication.academics.twelfthPerc}</span></div>
                                <div><span style={styles.label}>Preferred Course Target</span><span style={styles.value}>{selectedApplication.academics.course}</span></div>
                            </div>
                        </div>

                        <div style={styles.section}>
                            <h3 style={styles.sectionTitle}>4. Passport Information</h3>
                            <div style={styles.grid}>
                                <div><span style={styles.label}>Passport Number</span><span style={styles.value}>{selectedApplication.passport.number}</span></div>
                                <div><span style={styles.label}>Issuing Country</span><span style={styles.value}>{selectedApplication.passport.country}</span></div>
                                <div><span style={styles.label}>Issue Date</span><span style={styles.value}>{selectedApplication.passport.issueDate}</span></div>
                                <div><span style={styles.label}>Expiry Date</span><span style={styles.value}>{selectedApplication.passport.expiryDate}</span></div>
                            </div>
                        </div>

                        <div style={styles.section}>
                            <h3 style={styles.sectionTitle}>5. University Application Information</h3>
                            <div style={styles.grid}>
                                <div><span style={styles.label}>University Name</span><span style={styles.value}>{selectedApplication.applicationDetails.university}</span></div>
                                <div><span style={styles.label}>Program Applied</span><span style={styles.value}>{selectedApplication.applicationDetails.program}</span></div>
                                <div><span style={styles.label}>Intake Matrix</span><span style={styles.value}>{selectedApplication.applicationDetails.intake}</span></div>
                                <div><span style={styles.label}>Study Mode Layout</span><span style={styles.value}>{selectedApplication.applicationDetails.studyMode}</span></div>
                            </div>
                            <div style={{ marginTop: '10px' }}>
                                <span style={styles.label}>Student Remarks Context</span>
                                <p style={styles.value}>{selectedApplication.applicationDetails.remarks}</p>
                            </div>
                        </div>

                        <div style={styles.section}>
                            <h3 style={styles.sectionTitle}>6. Uploaded Documents Documentation</h3>
                            {selectedApplication.documents.map(doc => (
                                <div key={doc} style={styles.documentCard}>
                                    <span style={{ fontSize: '14px', fontWeight: '600', color: '#112D32' }}>📄 {doc}</span>
                                    <div>
                                        <button style={{ ...styles.button, marginRight: '8px', backgroundColor: '#254E58' }}>View File</button>
                                        <button style={{ ...styles.button, backgroundColor: '#4F4A41' }}>Download</button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div style={styles.section}>
                            <h3 style={styles.sectionTitle}>7. University Review</h3>
                            <div style={styles.grid}>
                                <div><span style={styles.label}>University Status</span><span style={styles.badge(selectedApplication.universityReview.status)}>{selectedApplication.universityReview.status}</span></div>
                                <div><span style={styles.label}>Reviewed By Authorized</span><span style={styles.value}>{selectedApplication.universityReview.reviewedBy}</span></div>
                                <div><span style={styles.label}>Review Date Logged</span><span style={styles.value}>{selectedApplication.universityReview.date}</span></div>
                            </div>
                            <div style={{ marginTop: '10px' }}>
                                <span style={styles.label}>University Remarks Notes</span>
                                <p style={{ ...styles.value, fontStyle: 'italic' }}>"{selectedApplication.universityReview.remarks}"</p>
                            </div>
                        </div>

                        <div style={styles.section}>
                            <h3 style={styles.sectionTitle}>8. Super Admin Decision Panel</h3>
                            <label style={styles.label}>Select Executive Authorization Status</label>
                            <select id="statusSelect" defaultValue={selectedApplication.superAdminReview.status} style={{ ...styles.input, width: '200px', marginBottom: '15px' }}>
                                <option value="Pending">Pending Evaluation</option>
                                <option value="Approved">Approved Clearance</option>
                                <option value="Rejected">Rejected Decision</option>
                            </select>

                            <label style={styles.label}>Action Process Remarks Note</label>
                            <textarea id="remarksText" style={styles.textarea} placeholder="Provide structural context remarks log regarding execution update decision details..." defaultValue={selectedApplication.superAdminReview.remarks}></textarea>

                            <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
                                <button style={{ ...styles.button, backgroundColor: '#254E58', padding: '10px 24px' }} onClick={() => handleUpdateStatus(selectedApplication.applicationId, document.getElementById('statusSelect').value, document.getElementById('remarksText').value)}>Save Process Decision</button>
                                <button style={{ ...styles.button, backgroundColor: '#4F4A41', padding: '10px 20px' }} onClick={() => setIsModalOpen(false)}>Close View</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}