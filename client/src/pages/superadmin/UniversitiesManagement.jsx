import React, { useState, useEffect } from 'react';
import axios from "axios";
const styles = {
    container: {
        padding: '32px',
        backgroundColor: '#F8FAFB',
        minHeight: '100vh',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
        color: '#112D32',
        boxSizing: 'border-box'
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '32px'
    },
    title: {
        fontSize: '28px',
        fontWeight: '700',
        color: '#112D32',
        margin: '0 0 6px 0',
        letterSpacing: '-0.5px'
    },
    subtitle: {
        fontSize: '14px',
        color: '#4F4A41',
        margin: 0
    },
    button: {
        padding: '10px 18px',
        borderRadius: '6px',
        border: 'none',
        backgroundColor: '#88BDBC',
        color: '#FFFFFF',
        cursor: 'pointer',
        fontWeight: '600',
        fontSize: '13px',
        transition: 'background-color 0.2s, opacity 0.2s',
        outline: 'none',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px'
    },
    analyticsGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '24px',
        marginBottom: '40px'
    },
    card: {
        backgroundColor: '#FFFFFF',
        padding: '24px',
        borderRadius: '12px',
        boxShadow: '0 4px 12px rgba(17, 45, 50, 0.03)',
        border: '1px solid #EBF0F3',
        transition: 'transform 0.2s, boxShadow 0.2s'
    },
    cardTitle: {
        fontSize: '12px',
        textTransform: 'uppercase',
        color: '#4F4A41',
        marginBottom: '12px',
        fontWeight: '600',
        letterSpacing: '0.5px'
    },
    cardValue: {
        fontSize: '32px',
        fontWeight: '700',
        color: '#254E58',
        lineHeight: '1'
    },
    section: {
        marginBottom: '40px'
    },
    sectionTitle: {
        fontSize: '18px',
        fontWeight: '700',
        color: '#254E58',
        marginBottom: '20px',
        letterSpacing: '-0.3px'
    },
    tableContainer: {
        backgroundColor: '#FFFFFF',
        borderRadius: '12px',
        border: '1px solid #EBF0F3',
        boxShadow: '0 4px 16px rgba(17, 45, 50, 0.02)',
        overflowX: 'auto'
    },
    table: {
        width: '100%',
        borderCollapse: 'collapse',
        textAlign: 'left'
    },
    th: {
        padding: '16px 24px',
        backgroundColor: '#F8FAFB',
        color: '#254E58',
        fontWeight: '600',
        fontSize: '13px',
        borderBottom: '1px solid #EBF0F3',
        textTransform: 'uppercase',
        letterSpacing: '0.3px'
    },
    td: {
        padding: '18px 24px',
        borderBottom: '1px solid #F1F4F6',
        fontSize: '14px',
        color: '#112D32',
        verticalAlign: 'middle'
    },
    actionButton: (bgColor, textColor) => ({
        padding: '6px 12px',
        borderRadius: '6px',
        border: 'none',
        backgroundColor: bgColor || '#F1F4F6',
        color: textColor || '#254E58',
        cursor: 'pointer',
        fontWeight: '600',
        fontSize: '12.5px',
        marginRight: '8px',
        transition: 'opacity 0.2s',
        outline: 'none'
    }),
    badgeStatus: (status) => {
        let bg = '#FAFAFA'; let color = '#5F6368';
        if (status === 'Verified' || status === 'ACTIVE') { bg = '#E8F5E9'; color = '#2E7D32'; }
        else if (status === 'Pending') { bg = '#FEF7E0'; color = '#B06000'; }
        else if (status === 'Rejected' || status === 'INACTIVE') { bg = '#FCE8E6'; color = '#C5221F'; }
        return {
            padding: '4px 10px',
            borderRadius: '4px',
            fontSize: '11.5px',
            fontWeight: '600',
            textTransform: 'uppercase',
            backgroundColor: bg,
            color: color,
            display: 'inline-block'
        };
    },
    modalOverlay: {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(17, 45, 50, 0.6)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000,
        padding: '24px',
        boxSizing: 'border-box'
    },
    detailsModal: {
        backgroundColor: '#FFFFFF',
        width: '90%',
        height: '90vh',
        borderRadius: '16px',
        padding: '40px',
        overflowY: 'auto',
        position: 'relative',
        boxShadow: '0 24px 48px rgba(17, 45, 50, 0.15)',
        boxSizing: 'border-box'
    },
    adminModal: {
        backgroundColor: '#FFFFFF',
        width: '100%',
        maxWidth: '650px',
        borderRadius: '16px',
        padding: '32px',
        position: 'relative',
        boxShadow: '0 24px 48px rgba(17, 45, 50, 0.15)',
        boxSizing: 'border-box'
    },
    closeIcon: {
        position: 'absolute',
        right: '24px',
        top: '24px',
        background: '#F1F4F6',
        border: 'none',
        fontSize: '14px',
        fontWeight: '700',
        color: '#4F4A41',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '32px',
        height: '32px',
        borderRadius: '50%',
        outline: 'none',
        zIndex: 10
    },
    modalTitle: {
        fontSize: '22px',
        fontWeight: '700',
        color: '#112D32',
        margin: '0 0 24px 0',
        borderBottom: '1px solid #EBF0F3',
        paddingBottom: '16px'
    },
    modalSection: {
        marginBottom: '32px',
        paddingBottom: '24px',
        borderBottom: '1px solid #EBF0F3'
    },
    modalSectionTitle: {
        fontSize: '15px',
        fontWeight: '700',
        color: '#254E58',
        marginBottom: '16px',
        textTransform: 'uppercase',
        letterSpacing: '0.5px'
    },
    infoGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '20px'
    },
    formGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '20px'
    },
    formGroup: {
        display: 'flex',
        flexDirection: 'column',
        gap: '6px'
    },
    label: {
        fontSize: '11px',
        color: '#4F4A41',
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: '0.3px'
    },
    infoValue: {
        fontSize: '14px',
        fontWeight: '500',
        color: '#112D32',
        wordBreak: 'break-word'
    },
    chipContainer: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '10px'
    },
    chip: {
        padding: '8px 16px',
        backgroundColor: '#F1F4F6',
        color: '#254E58',
        borderRadius: '20px',
        fontSize: '13px',
        fontWeight: '600'
    },
    input: {
        padding: '12px 14px',
        borderRadius: '6px',
        border: '1px solid #DDE3EA',
        fontSize: '14px',
        color: '#112D32',
        backgroundColor: '#FFFFFF',
        outline: 'none',
        width: '100%',
        boxSizing: 'border-box'
    },
    select: {
        padding: '12px 14px',
        borderRadius: '6px',
        border: '1px solid #DDE3EA',
        fontSize: '14px',
        color: '#112D32',
        backgroundColor: '#FFFFFF',
        outline: 'none',
        cursor: 'pointer',
        width: '100%',
        boxSizing: 'border-box'
    },
    controlsBox: {
        backgroundColor: '#F8FAFB',
        padding: '24px',
        borderRadius: '10px',
        border: '1px solid #EBF0F3',
        display: 'flex',
        gap: '12px',
        marginTop: '16px'
    }
};

const API_BASE_URL = "http://localhost:5000/api";

export default function UniversityManagement() {
    const [universities, setUniversities] = useState([]);
    const [admins, setAdmins] = useState([]);
    const [selectedUniversity, setSelectedUniversity] = useState(null);
    const [showUniversityModal, setShowUniversityModal] = useState(false);
    const [showAdminModal, setShowAdminModal] = useState(false);

    const [adminForm, setAdminForm] = useState({
        universityId: '',
        fullName: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
        designation: '',
        status: 'Active'
    });

    useEffect(() => {
        fetchUniversities();
        fetchAdmins();
    }, []);

    const fetchUniversities = () => {
        const databaseReadyData = [
            {
                id: 'UNIV-001',
                name: 'Sharda University',
                country: 'India',
                city: 'Greater Noida',
                about: 'Sharda University has established itself as a high-quality education provider with prime focus on holistic learning and competitive abilities.',
                courses: ['AI', 'ML', 'Data Science', 'MBA', 'Cyber Security'],
                eligibility: { minPercentage: '60%', ielts: '6.0', toefl: '78' },
                fees: { tuition: '$4,500 / Year', hostel: '$1,200 / Year', application: '$50', living: '$1,500 / Year' },
                facilities: ['Library', 'Hostel', 'Sports Complex', 'WiFi Campus'],
                verificationStatus: 'Verified',
                assignedAdmin: { name: 'Dr. Ramesh Kumar', email: 'ramesh.sharda@eduprovat.com' }
            },
            {
                id: 'UNIV-002',
                name: 'Chandigarh University',
                country: 'India',
                city: 'Mohali',
                about: 'Chandigarh University (CU) is a leading Indian institution offering its students a unique amalgamation of professional and academic excellence.',
                courses: ['AI', 'ML', 'Data Science', 'MBA'],
                eligibility: { minPercentage: '65%', ielts: '6.5', toefl: '80' },
                fees: { tuition: '$5,000 / Year', hostel: '$1,400 / Year', application: '$60', living: '$1,600 / Year' },
                facilities: ['Library', 'Hostel', 'WiFi Campus'],
                verificationStatus: 'Pending',
                assignedAdmin: { name: 'Prof. S. Sandhu', email: 'sandhu.cu@eduprovat.com' }
            }
        ];
        setUniversities(databaseReadyData);
    };

    const fetchAdmins = () => {
        const databaseReadyAdmins = [
            { id: 'ADM-01', name: 'Dr. Ramesh Kumar', university: 'Sharda University', email: 'ramesh.sharda@eduprovat.com', phone: '+91 98765 43210', status: 'Active', lastLogin: '2026-06-13 14:22' },
            { id: 'ADM-02', name: 'Prof. S. Sandhu', university: 'Chandigarh University', email: 'sandhu.cu@eduprovat.com', phone: '+91 98765 01234', status: 'Active', lastLogin: '2026-06-12 09:15' }
        ];
        setAdmins(databaseReadyAdmins);
    };

    const createUniversityAdmin = async (e) => {
        e.preventDefault();

        if (adminForm.password !== adminForm.confirmPassword) {
            alert("Passwords do not match");
            return;
        }

        try {
            const token = localStorage.getItem("token");
            console.log(`${API_BASE_URL}/university-admin/create-admin`);
            await axios.post(
                `${API_BASE_URL}/university-admin/create-admin`,
                {
                    universityId: adminForm.universityId,
                    fullName: adminForm.fullName,
                    email: adminForm.email,
                    phone: adminForm.phone,
                    designation: adminForm.designation,
                    password: adminForm.password,
                    status: adminForm.status
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("University Admin created successfully.");

            // Reload admins from database
            // fetchUniversityAdmins();

            setShowAdminModal(false);

            setAdminForm({
                universityId: "",
                fullName: "",
                email: "",
                phone: "",
                designation: "",
                password: "",
                confirmPassword: "",
                status: "ACTIVE"
            });

        } catch (error) {
            console.error(error);

            alert(
                error.response?.data?.message ||
                "Failed to create University Admin"
            );
        }
    };

    const handleOpenDetails = (univ) => {
        setSelectedUniversity(univ);
        setShowUniversityModal(true);
    };

    return (
        <div style={styles.container}>

            {/* Page Header */}
            <header style={styles.header}>
                <div>
                    <h1 style={styles.title}>University Management</h1>
                    <p style={styles.subtitle}>Manage university partnerships, verify university information and administer university accounts.</p>
                </div>
                <button style={styles.button} onClick={() => setShowAdminModal(true)}>
                    Create University Admin
                </button>
            </header>

            {/* Analytics Section */}
            <section style={styles.analyticsGrid}>
                {[
                    { title: 'Total Universities', val: universities.length },
                    { title: 'Verified Universities', val: universities.filter(u => u.verificationStatus === 'Verified').length },
                    { title: 'Pending Verification', val: universities.filter(u => u.verificationStatus === 'Pending').length },
                    { title: 'Total University Admins', val: admins.length }
                ].map((item, index) => (
                    <div key={index} style={styles.card}>
                        <div style={styles.cardTitle}>{item.title}</div>
                        <div style={styles.cardValue}>{item.val}</div>
                    </div>
                ))}
            </section>

            {/* Section 1: University Listing Table */}
            <section style={styles.section}>
                <h2 style={styles.sectionTitle}>University Listing</h2>
                <div style={styles.tableContainer}>
                    <table style={styles.table}>
                        <thead>
                            <tr>
                                <th style={styles.th}>University Name</th>
                                <th style={styles.th}>Country</th>
                                <th style={styles.th}>Verification Status</th>
                                <th style={styles.th}>Assigned Admin</th>
                                <th style={{ ...styles.th, textAlign: 'right' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {universities.map(univ => (
                                <tr key={univ.id}>
                                    <td style={{ ...styles.td, fontWeight: '600', color: '#254E58' }}>{univ.name}</td>
                                    <td style={styles.td}>{univ.country}</td>
                                    <td style={styles.td}>
                                        <span style={styles.badgeStatus(univ.verificationStatus)}>{univ.verificationStatus}</span>
                                    </td>
                                    <td style={styles.td}>{univ.assignedAdmin?.name || 'Unassigned'}</td>
                                    <td style={{ ...styles.td, textAlign: 'right' }}>
                                        <button style={styles.actionButton('#88BDBC', '#FFFFFF')} onClick={() => handleOpenDetails(univ)}>View Details</button>
                                        <button style={styles.actionButton('#E8F5E9', '#2E7D32')} onClick={() => verifyUniversity(univ.id, 'Verified')}>Verify</button>
                                        <button style={styles.actionButton('#FCE8E6', '#C5221F')} onClick={() => verifyUniversity(univ.id, 'Disabled')}>Disable</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            {/* Section 2: University Admin Management Table */}
            <section style={styles.section}>
                <h2 style={styles.sectionTitle}>University Admin Management</h2>
                <div style={styles.tableContainer}>
                    <table style={styles.table}>
                        <thead>
                            <tr>
                                <th style={styles.th}>Admin Name</th>
                                <th style={styles.th}>University</th>
                                <th style={styles.th}>Email</th>
                                <th style={styles.th}>Phone</th>
                                <th style={styles.th}>Status</th>
                                <th style={styles.th}>Last Login</th>
                                <th style={{ ...styles.th, textAlign: 'right' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {admins.map(admin => (
                                <tr key={admin.id}>
                                    <td style={{ ...styles.td, fontWeight: '600' }}>{admin.name}</td>
                                    <td style={styles.td}>{admin.university}</td>
                                    <td style={styles.td}>{admin.email}</td>
                                    <td style={styles.td}>{admin.phone}</td>
                                    <td style={styles.td}>
                                        <span style={styles.badgeStatus(admin.status)}>{admin.status}</span>
                                    </td>
                                    <td style={{ ...styles.td, fontSize: '13px', color: '#4F4A41' }}>{admin.lastLogin}</td>
                                    <td style={{ ...styles.td, textAlign: 'right' }}>
                                        <button style={styles.actionButton('#F1F4F6', '#112D32')} onClick={() => alert(`Edit framework for ${admin.name}`)}>Edit</button>
                                        <button style={styles.actionButton('#F1F4F6', '#112D32')} onClick={() => alert(`Password reset token triggered for ${admin.email}`)}>Reset Password</button>
                                        <button style={styles.actionButton('#FCE8E6', '#C5221F')} onClick={() => alert(`Toggled disable execution layer for ${admin.id}`)}>Disable</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            {/* University Details Modal */}
            {showUniversityModal && selectedUniversity && (
                <div style={styles.modalOverlay} onClick={() => setShowUniversityModal(false)}>
                    <div style={styles.detailsModal} onClick={e => e.stopPropagation()}>
                        <button style={styles.closeIcon} onClick={() => setShowUniversityModal(false)}>✕</button>
                        <h2 style={styles.modalTitle}>University Enterprise Record: {selectedUniversity.name}</h2>

                        <div style={styles.modalSection}>
                            <h3 style={styles.modalSectionTitle}>Basic Information</h3>
                            <div style={styles.infoGrid}>
                                <div><span style={styles.label}>University Name</span><div style={styles.infoValue}>{selectedUniversity.name}</div></div>
                                <div><span style={styles.label}>Country</span><div style={styles.infoValue}>{selectedUniversity.country}</div></div>
                                <div><span style={styles.label}>City</span><div style={styles.infoValue}>{selectedUniversity.city}</div></div>
                            </div>
                        </div>

                        <div style={styles.modalSection}>
                            <h3 style={styles.modalSectionTitle}>About University</h3>
                            <div style={styles.infoValue}>{selectedUniversity.about}</div>
                        </div>

                        <div style={styles.modalSection}>
                            <h3 style={styles.modalSectionTitle}>Courses Offered</h3>
                            <div style={styles.chipContainer}>
                                {selectedUniversity.courses.map((course, idx) => (
                                    <span key={idx} style={{ ...styles.chip, backgroundColor: '#254E58', color: '#FFFFFF' }}>{course}</span>
                                ))}
                            </div>
                        </div>

                        <div style={styles.modalSection}>
                            <h3 style={styles.modalSectionTitle}>Eligibility Requirements</h3>
                            <div style={styles.infoGrid}>
                                <div><span style={styles.label}>Minimum Percentage</span><div style={styles.infoValue}>{selectedUniversity.eligibility.minPercentage}</div></div>
                                <div><span style={styles.label}>IELTS Requirement</span><div style={styles.infoValue}>{selectedUniversity.eligibility.ielts}</div></div>
                                <div><span style={styles.label}>TOEFL Requirement</span><div style={styles.infoValue}>{selectedUniversity.eligibility.toefl}</div></div>
                            </div>
                        </div>

                        <div style={styles.modalSection}>
                            <h3 style={styles.modalSectionTitle}>Fee Structure</h3>
                            <div style={styles.infoGrid}>
                                <div><span style={styles.label}>Tuition Fees</span><div style={styles.infoValue}>{selectedUniversity.fees.tuition}</div></div>
                                <div><span style={styles.label}>Hostel Fees</span><div style={styles.infoValue}>{selectedUniversity.fees.hostel}</div></div>
                                <div><span style={styles.label}>Application Fees</span><div style={styles.infoValue}>{selectedUniversity.fees.application}</div></div>
                                <div><span style={styles.label}>Living Cost</span><div style={styles.infoValue}>{selectedUniversity.fees.living}</div></div>
                            </div>
                        </div>

                        <div style={styles.modalSection}>
                            <h3 style={styles.modalSectionTitle}>Facilities</h3>
                            <div style={styles.chipContainer}>
                                {selectedUniversity.facilities.map((facility, idx) => (
                                    <span key={idx} style={styles.chip}>{facility}</span>
                                ))}
                            </div>
                        </div>

                        <div style={styles.modalSection}>
                            <h3 style={styles.modalSectionTitle}>Verification Controls</h3>
                            <div style={styles.controlsBox}>
                                <button style={{ ...styles.button, backgroundColor: '#2E7D32' }} onClick={() => verifyUniversity(selectedUniversity.id, 'Verified')}>Approve University</button>
                                <button style={{ ...styles.button, backgroundColor: '#991B1B' }} onClick={() => verifyUniversity(selectedUniversity.id, 'Rejected')}>Reject University</button>
                                <button style={{ ...styles.button, backgroundColor: '#4F4A41' }} onClick={() => verifyUniversity(selectedUniversity.id, 'Pending')}>Request Changes</button>
                            </div>
                        </div>

                    </div>
                </div>
            )}

            {/* Create University Admin Modal */}
            {showAdminModal && (
                <div style={styles.modalOverlay} onClick={() => setShowAdminModal(false)}>
                    <div style={styles.adminModal} onClick={e => e.stopPropagation()}>
                        <button style={styles.closeIcon} onClick={() => setShowAdminModal(false)}>✕</button>
                        <h2 style={styles.modalTitle}>Create University Admin Account</h2>

                        <form onSubmit={createUniversityAdmin} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <div style={styles.formGroup}>
                                <label style={styles.label}>Assign University Dropdown</label>
                                <select
                                    style={styles.select}
                                    required
                                    value={adminForm.universityId}
                                    onChange={e => setAdminForm({ ...adminForm, universityId: e.target.value })}
                                >
                                    <option value="">Select University Target Association</option>
                                    {universities.map(u => (
                                        <option key={u.id} value={u.id}>{u.name}</option>
                                    ))}
                                </select>
                            </div>

                            <div style={styles.formGrid}>
                                <div style={styles.formGroup}>
                                    <label style={styles.label}>Full Name</label>
                                    <input type="text" required style={styles.input} value={adminForm.fullName} onChange={e => setAdminForm({ ...adminForm, fullName: e.target.value })} />
                                </div>
                                <div style={styles.formGroup}>
                                    <label style={styles.label}>Email Address</label>
                                    <input type="email" required style={styles.input} value={adminForm.email} onChange={e => setAdminForm({ ...adminForm, email: e.target.value })} />
                                </div>
                            </div>

                            <div style={styles.formGrid}>
                                <div style={styles.formGroup}>
                                    <label style={styles.label}>Phone Number</label>
                                    <input type="text" style={styles.input} value={adminForm.phone} onChange={e => setAdminForm({ ...adminForm, phone: e.target.value })} />
                                </div>
                                <div style={styles.formGroup}>
                                    <label style={styles.label}>Designation</label>
                                    <input type="text" style={styles.input} value={adminForm.designation} onChange={e => setAdminForm({ ...adminForm, designation: e.target.value })} />
                                </div>
                            </div>

                            <div style={styles.formGrid}>
                                <div style={styles.formGroup}>
                                    <label style={styles.label}>Password</label>
                                    <input type="password" required style={styles.input} value={adminForm.password} onChange={e => setAdminForm({ ...adminForm, password: e.target.value })} />
                                </div>
                                <div style={styles.formGroup}>
                                    <label style={styles.label}>Confirm Password</label>
                                    <input type="password" required style={styles.input} value={adminForm.confirmPassword} onChange={e => setAdminForm({ ...adminForm, confirmPassword: e.target.value })} />
                                </div>
                            </div>

                            <div style={styles.formGroup}>
                                <label style={styles.label}>Status</label>
                                <select style={styles.select} value={adminForm.status} onChange={e => setAdminForm({ ...adminForm, status: e.target.value })} >
                                    <option value="ACTIVE">ACTIVE</option>
                                    <option value="INACTIVE">INACTIVE</option>
                                </select>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '12px' }}>
                                <button type="button" style={{ ...styles.button, backgroundColor: '#4F4A41' }} onClick={() => setShowAdminModal(false)}>Cancel</button>
                                <button type="submit" style={{ ...styles.button, backgroundColor: '#254E58' }}>Create Admin</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

        </div>
    );
}