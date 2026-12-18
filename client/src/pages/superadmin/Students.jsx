import React, { useState, useEffect } from 'react';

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
    analyticsGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '20px',
        marginBottom: '32px'
    },
    card: {
        backgroundColor: '#FFFFFF',
        padding: '24px',
        borderRadius: '12px',
        boxShadow: '0 4px 12px rgba(17, 45, 50, 0.03)',
        border: '1px solid #EBF0F3',
        transition: 'transform 0.2s, boxShadow 0.2s',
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
        fontSize: '28px',
        fontWeight: '700',
        color: '#254E58',
        lineHeight: '1'
    },
    filters: {
        backgroundColor: '#FFFFFF',
        padding: '20px',
        borderRadius: '12px',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '12px',
        marginBottom: '24px',
        alignItems: 'center',
        boxShadow: '0 2px 8px rgba(17, 45, 50, 0.02)',
        border: '1px solid #EBF0F3'
    },
    input: {
        padding: '10px 14px',
        borderRadius: '6px',
        border: '1px solid #DDE3EA',
        fontSize: '13px',
        color: '#112D32',
        backgroundColor: '#FFFFFF',
        outline: 'none',
        minWidth: '160px',
        flex: '1'
    },
    select: {
        padding: '10px 14px',
        borderRadius: '6px',
        border: '1px solid #DDE3EA',
        fontSize: '13px',
        color: '#112D32',
        backgroundColor: '#FFFFFF',
        outline: 'none',
        cursor: 'pointer',
        minWidth: '150px',
        flex: '1'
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
        padding: '16px',
        backgroundColor: '#F8FAFB',
        color: '#254E58',
        fontWeight: '600',
        fontSize: '13px',
        borderBottom: '1px solid #EBF0F3',
        textTransform: 'uppercase',
        letterSpacing: '0.3px'
    },
    td: {
        padding: '16px',
        borderBottom: '1px solid #F1F4F6',
        fontSize: '13.5px',
        color: '#112D32',
        verticalAlign: 'middle'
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
        transition: 'background-color 0.2s',
        outline: 'none'
    },
    iconButton: (bgColor) => ({
        padding: '8px 14px',
        borderRadius: '6px',
        border: 'none',
        backgroundColor: bgColor || '#F1F4F6',
        color: '#FFFFFF',
        cursor: 'pointer',
        fontWeight: '600',
        fontSize: '13px',
        marginRight: '6px',
        transition: 'opacity 0.2s',
        outline: 'none'
    }),
    badgeCompletion: (pct) => {
        let bg = '#FCE8E6'; let color = '#C5221F';
        if (pct === 100) { bg = '#E6F4EA'; color = '#137333'; }
        else if (pct >= 70) { bg = '#FEF7E0'; color = '#B06000'; }
        return {
            padding: '4px 8px',
            borderRadius: '20px',
            fontSize: '11.5px',
            fontWeight: '600',
            backgroundColor: bg,
            color: color,
            display: 'inline-block'
        };
    },
    badgeStatus: (status) => {
        let bg = '#FAFAFA'; let color = '#5F6368';
        if (status === 'Active') { bg = '#E8F5E9'; color = '#2E7D32'; }
        else if (status === 'Inactive') { bg = '#FFF3E0'; color = '#E65100'; }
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
    modal: {
        backgroundColor: '#FFFFFF',
        width: '85%',
        height: '90%',
        borderRadius: '16px',
        padding: '32px',
        overflowY: 'auto',
        position: 'relative',
        boxShadow: '0 24px 48px rgba(17, 45, 50, 0.15)',
        boxSizing: 'border-box'
    },
    closeCrossButton: {
        position: 'absolute',
        right: '24px',
        top: '24px',
        background: '#F1F4F6',
        border: 'none',
        fontSize: '16px',
        fontWeight: '700',
        color: '#4F4A41',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '32px',
        height: '32px',
        borderRadius: '50%',
        outline: 'none'
    },
    section: {
        marginBottom: '32px',
        paddingBottom: '20px',
        borderBottom: '1px solid #EBF0F3'
    },
    sectionTitle: {
        fontSize: '16px',
        fontWeight: '700',
        color: '#254E58',
        marginBottom: '18px',
        textTransform: 'uppercase',
        letterSpacing: '0.5px'
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '16px'
    },
    label: {
        fontSize: '11px',
        color: '#4F4A41',
        display: 'block',
        marginBottom: '4px',
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: '0.3px'
    },
    value: {
        fontSize: '14px',
        fontWeight: '500',
        color: '#112D32',
        wordBreak: 'break-word'
    },
    documentGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '14px'
    },
    documentCard: {
        padding: '16px',
        border: '1px solid #EBF0F3',
        borderRadius: '8px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#F8FAFB'
    },
    textarea: {
        width: '100%',
        padding: '12px',
        borderRadius: '6px',
        border: '1px solid #DDE3EA',
        marginTop: '6px',
        minHeight: '80px',
        fontSize: '13.5px',
        fontFamily: 'inherit',
        boxSizing: 'border-box',
        outline: 'none'
    },
    deleteModal: {
        backgroundColor: '#FFFFFF',
        width: '100%',
        maxWidth: '480px',
        borderRadius: '12px',
        padding: '28px',
        boxShadow: '0 20px 40px rgba(17, 45, 50, 0.15)',
        boxSizing: 'border-box'
    }
};

export default function Students() {
    const [students, setStudents] = useState([]);
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [studentToDelete, setStudentToDelete] = useState(null);
    const [loading, setLoading] = useState(true);

    const [searchTerm, setSearchTerm] = useState('');
    const [searchId, setSearchId] = useState('');
    const [searchEmail, setSearchEmail] = useState('');
    const [filterCountry, setFilterCountry] = useState('');
    const [filterStatus, setFilterStatus] = useState('');
    const [filterCompletion, setFilterCompletion] = useState('');

    const [localStatus, setLocalStatus] = useState('');
    const [localNotes, setLocalNotes] = useState('');

    useEffect(() => {
        fetchStudents();
    }, []);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setIsModalOpen(false);
                setIsDeleteModalOpen(false);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const fetchStudents = () => {
        setLoading(true);
        const mockStudents = Array.from({ length: 12 }, (_, i) => {
            const completionRates = [100, 85, 40, 100, 75, 50, 100, 90, 30, 100, 80, 60];
            const statuses = ['Active', 'Active', 'Inactive', 'Active', 'Inactive', 'Active', 'Active', 'Inactive', 'Inactive', 'Active', 'Active', 'Active'];
            const countries = ['India', 'Nepal', 'Bangladesh', 'Sri Lanka', 'UAE', 'India', 'Nepal', 'India', 'Bangladesh', 'Sri Lanka', 'UAE', 'India'];
            const courses = ['B.Tech Computer Science', 'BBA International Business', 'MBA Data Analytics', 'B.Sc Biotechnology', 'B.Tech Mechanical Engineering', 'B.Arch Architecture'];

            const pct = completionRates[i % completionRates.length];
            const completionLabel = pct === 100 ? 'Complete (100%)' : pct >= 70 ? 'Nearly Complete (70-99%)' : 'Incomplete (<70%)';

            return {
                studentId: `STU-2026-${200 + i}`,
                basicInfo: {
                    firstName: ['Amit', 'Subash', 'Ananya', 'Rahul', 'Zayan', 'Pooja', 'Niranjan', 'Vikram', 'Fatima', 'Rohan', 'Karan', 'Siddharth'][i],
                    lastName: ['Sharma', 'Pradhan', 'Das', 'Sen', 'Khan', 'Patel', 'Joshi', 'Mehta', 'Ali', 'Verma', 'Nair', 'Reddy'][i],
                    gender: i % 3 === 2 ? 'Female' : 'Male',
                    dob: `1998-0${(i % 9) + 1}-15`,
                    email: `student.${200 + i}@eduprovatsoft.com`,
                    phone: `+91 98765 43${10 + i}`,
                    maritalStatus: i % 4 === 0 ? 'Married' : 'Single',
                    originCountry: countries[i % countries.length]
                },
                parents: {
                    fatherName: `Father ${i + 1} Name`,
                    fatherPhone: `+91 90000 123${10 + i}`,
                    fatherOccupation: i % 2 === 0 ? 'Business' : 'Government Service',
                    motherName: `Mother ${i + 1} Name`,
                    motherPhone: `+91 80000 567${10 + i}`,
                    motherOccupation: i % 3 === 0 ? 'Homemaker' : 'Teacher',
                    guardianName: `N/A`,
                    guardianPhone: `N/A`
                },
                address: {
                    country: countries[i % countries.length],
                    state: ['Delhi', 'Bagmati', 'Dhaka', 'Western', 'Dubai', 'Maharashtra', 'Gandaki', 'Karnataka', 'Chittagong', 'Central', 'Abu Dhabi', 'Telangana'][i],
                    city: ['New Delhi', 'Kathmandu', 'Dhaka', 'Colombo', 'Dubai', 'Mumbai', 'Pokhara', 'Bengaluru', 'Chattogram', 'Kandy', 'Abu Dhabi', 'Hyderabad'][i],
                    postalCode: `${110001 + i * 15}`,
                    fullAddress: `${45 + i}, Operational Residency Street Line, Sector Block Alpha`
                },
                identity: {
                    aadhaarNumber: `[Aadhaar Redacted]`,
                    nationality: i % 5 === 4 ? 'Emirati' : 'Indian',
                    citizenshipCountry: countries[i % countries.length],
                    dualCitizenship: 'No',
                    secondCitizenship: 'N/A'
                },
                passport: {
                    passportName: `${['Amit', 'Subash', 'Ananya', 'Rahul', 'Zayan', 'Pooja', 'Niranjan', 'Vikram', 'Fatima', 'Rohan', 'Karan', 'Siddharth'][i]} ${['Sharma', 'Pradhan', 'Das', 'Sen', 'Khan', 'Patel', 'Joshi', 'Mehta', 'Ali', 'Verma', 'Nair', 'Reddy'][i]}`,
                    passportNumber: `Z${500000 + i * 133}`,
                    issuingAuthority: 'Passport Office Authority',
                    placeOfIssue: 'National Capital Region',
                    issuingCountry: countries[i % countries.length],
                    issueDate: '2021-05-20',
                    expiryDate: '2031-05-19'
                },
                academics: {
                    tenthSchool: 'St. Xavier Public School',
                    tenthBoard: 'CBSE',
                    tenthPercentage: `${85 + (i % 11)}%`,
                    twelfthSchool: 'National Academy College',
                    twelfthBoard: 'ISC',
                    twelfthPercentage: `${82 + (i % 13)}%`,
                    course: courses[i % courses.length]
                },
                documents: [
                    { id: 'doc1', name: 'Passport' },
                    { id: 'doc2', name: 'Aadhaar Card' },
                    { id: 'doc3', name: '10th Marksheet' },
                    { id: 'doc4', name: '12th Marksheet' },
                    { id: 'doc5', name: 'Degree Certificate' },
                    { id: 'doc6', name: 'Resume' }
                ],
                accountInfo: {
                    registrationDate: `2026-01-${10 + i}`,
                    lastLogin: `2026-06-13 14:${10 + i}`,
                    profileCompletion: pct,
                    profileCompletionLabel: completionLabel,
                    accountStatus: statuses[i % statuses.length],
                    adminNotes: ''
                }
            };
        });
        setStudents(mockStudents);
        setLoading(false);
    };

    const updateStudentStatus = (id, newStatus, notes) => {
        setStudents(prev => prev.map(student => {
            if (student.studentId === id) {
                return {
                    ...student,
                    accountInfo: {
                        ...student.accountInfo,
                        accountStatus: newStatus,
                        adminNotes: notes
                    }
                };
            }
            return student;
        }));
        setIsModalOpen(false);
    };

    const deleteStudent = (id) => {
        setStudents(prev => prev.filter(student => student.studentId !== id));
        setIsDeleteModalOpen(false);
        setStudentToDelete(null);
    };

    const handleOpenProfile = (student) => {
        setSelectedStudent(student);
        setLocalStatus(student.accountInfo.accountStatus);
        setLocalNotes(student.accountInfo.adminNotes || '');
        setIsModalOpen(true);
    };

    const handleDeleteTrigger = (student, e) => {
        e.stopPropagation();
        setStudentToDelete(student);
        setIsDeleteModalOpen(true);
    };

    const filteredStudents = students.filter(s => {
        const fullName = `${s.basicInfo.firstName} ${s.basicInfo.lastName}`.toLowerCase();
        const matchesName = fullName.includes(searchTerm.toLowerCase());
        const matchesId = s.studentId.toLowerCase().includes(searchId.toLowerCase());
        const matchesEmail = s.basicInfo.email.toLowerCase().includes(searchEmail.toLowerCase());
        const matchesCountry = filterCountry ? s.address.country === filterCountry : true;
        const matchesStatus = filterStatus ? s.accountInfo.accountStatus === filterStatus : true;
        const matchesCompletion = filterCompletion ? s.accountInfo.profileCompletionLabel === filterCompletion : true;
        return matchesName && matchesId && matchesEmail && matchesCountry && matchesStatus && matchesCompletion;
    });

    return (
        <div style={styles.container}>
            <header style={styles.header}>
                <h1 style={styles.title}>Student Management</h1>
                <p style={styles.subtitle}>Review, monitor and manage registered student accounts across the platform.</p>
            </header>

            <section style={styles.analyticsGrid}>
                {[
                    { title: 'Total Students', val: students.length },
                    { title: 'Active Accounts', val: students.filter(s => s.accountInfo.accountStatus === 'Active').length },
                    { title: 'Incomplete Profiles', val: students.filter(s => s.accountInfo.profileCompletion < 70).length },
                    { title: 'Inactive Accounts', val: students.filter(s => s.accountInfo.accountStatus === 'Inactive').length }
                ].map((item, idx) => (
                    <div
                        key={idx}
                        style={styles.card}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-2px)';
                            e.currentTarget.style.boxShadow = '0 6px 16px rgba(17, 45, 50, 0.06)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'none';
                            e.currentTarget.style.boxShadow = '0 4px 12px rgba(17, 45, 50, 0.03)';
                        }}
                    >
                        <div style={styles.cardTitle}>{item.title}</div>
                        <div style={styles.cardValue}>{loading ? '...' : item.val}</div>
                    </div>
                ))}
            </section>

            <section style={styles.filters}>
                <input
                    style={styles.input}
                    placeholder="Search Student Name"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <input
                    style={styles.input}
                    placeholder="Search Student ID"
                    value={searchId}
                    onChange={(e) => setSearchId(e.target.value)}
                />
                <input
                    style={styles.input}
                    placeholder="Search Email"
                    value={searchEmail}
                    onChange={(e) => setSearchEmail(e.target.value)}
                />
                <select
                    style={styles.select}
                    value={filterCountry}
                    onChange={(e) => setFilterCountry(e.target.value)}
                >
                    <option value="">All Countries</option>
                    <option value="India">India</option>
                    <option value="Nepal">Nepal</option>
                    <option value="Bangladesh">Bangladesh</option>
                    <option value="Sri Lanka">Sri Lanka</option>
                    <option value="UAE">UAE</option>
                </select>
                <select
                    style={styles.select}
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                >
                    <option value="">All Statuses</option>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                </select>
                <select
                    style={styles.select}
                    value={filterCompletion}
                    onChange={(e) => setFilterCompletion(e.target.value)}
                >
                    <option value="">All Profile Completion</option>
                    <option value="Complete (100%)">Complete (100%)</option>
                    <option value="Nearly Complete (70-99%)">Nearly Complete (70-99%)</option>
                    <option value="Incomplete (<70%)">Incomplete (&lt;70%)</option>
                </select>
                <button
                    style={{ ...styles.button, backgroundColor: '#254E58' }}
                    onClick={() => alert('Exporting student record stream data matrix ledger...')}
                >
                    Export Students
                </button>
            </section>

            <div style={styles.tableContainer}>
                <table style={styles.table}>
                    <thead>
                        <tr>
                            <th style={styles.th}>Student ID</th>
                            <th style={styles.th}>Student Name</th>
                            <th style={styles.th}>Email</th>
                            <th style={styles.th}>Phone Number</th>
                            <th style={styles.th}>Country</th>
                            <th style={styles.th}>Preferred Course</th>
                            <th style={styles.th}>Profile Completion</th>
                            <th style={styles.th}>Account Status</th>
                            <th style={styles.th}>Last Login</th>
                            <th style={{ ...styles.th, textAlign: 'right' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan="10" style={{ ...styles.td, textAlign: 'center', padding: '40px', color: '#4F4A41' }}>
                                    Loading pipeline tracking registers...
                                </td>
                            </tr>
                        ) : filteredStudents.length === 0 ? (
                            <tr>
                                <td colSpan="10" style={{ ...styles.td, textAlign: 'center', padding: '40px', color: '#4F4A41' }}>
                                    No matching student records logged in this segment.
                                </td>
                            </tr>
                        ) : (
                            filteredStudents.map((app) => (
                                <tr key={app.studentId} style={{ borderBottom: '1px solid #F1F4F6' }}>
                                    <td style={{ ...styles.td, fontWeight: '700', color: '#254E58' }}>{app.studentId}</td>
                                    <td style={{ ...styles.td, fontWeight: '600' }}>{`${app.basicInfo.firstName} ${app.basicInfo.lastName}`}</td>
                                    <td style={styles.td}>{app.basicInfo.email}</td>
                                    <td style={styles.td}>{app.basicInfo.phone}</td>
                                    <td style={styles.td}>{app.address.country}</td>
                                    <td style={styles.td}>{app.academics.course}</td>
                                    <td style={styles.td}>
                                        <span style={styles.badgeCompletion(app.accountInfo.profileCompletion)}>
                                            {app.accountInfo.profileCompletion}%
                                        </span>
                                    </td>
                                    <td style={styles.td}>
                                        <span style={styles.badgeStatus(app.accountInfo.accountStatus)}>
                                            {app.accountInfo.accountStatus}
                                        </span>
                                    </td>
                                    <td style={{ ...styles.td, fontSize: '12px', color: '#4F4A41' }}>{app.accountInfo.lastLogin}</td>
                                    <td style={{ ...styles.td, textAlign: 'right', whiteSpace: 'nowrap' }}>
                                        <button
                                            style={styles.iconButton('#88BDBC')}
                                            onClick={() => handleOpenProfile(app)}
                                            title="View Profile"
                                        >
                                            👁 Details
                                        </button>
                                        <button
                                            style={styles.iconButton('#991B1B')}
                                            onClick={(e) => handleDeleteTrigger(app, e)}
                                            title="Delete Account"
                                        >
                                            🗑 Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {isModalOpen && selectedStudent && (
                <div
                    style={styles.modalOverlay}
                    onClick={() => setIsModalOpen(false)}
                >
                    <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
                        <button
                            type="button"
                            style={styles.closeCrossButton}
                            onClick={() => setIsModalOpen(false)}
                            aria-label="Close Profile View"
                        >
                            ✕
                        </button>

                        <h2 style={{ fontSize: '22px', fontWeight: '700', color: '#112D32', marginBottom: '24px', borderBottom: '2px solid #88BDBC', paddingBottom: '12px' }}>
                            Student Enterprise Profile Vault: {selectedStudent.studentId}
                        </h2>

                        <div style={styles.section}>
                            <h3 style={styles.sectionTitle}>1. Basic Information</h3>
                            <div style={styles.grid}>
                                <div><span style={styles.label}>First Name</span><div style={styles.value}>{selectedStudent.basicInfo.firstName}</div></div>
                                <div><span style={styles.label}>Last Name</span><div style={styles.value}>{selectedStudent.basicInfo.lastName}</div></div>
                                <div><span style={styles.label}>Gender</span><div style={styles.value}>{selectedStudent.basicInfo.gender}</div></div>
                                <div><span style={styles.label}>Date Of Birth</span><div style={styles.value}>{selectedStudent.basicInfo.dob}</div></div>
                                <div><span style={styles.label}>Email Address</span><div style={styles.value}>{selectedStudent.basicInfo.email}</div></div>
                                <div><span style={styles.label}>Phone Number</span><div style={styles.value}>{selectedStudent.basicInfo.phone}</div></div>
                                <div><span style={styles.label}>Marital Status</span><div style={styles.value}>{selectedStudent.basicInfo.maritalStatus}</div></div>
                                <div><span style={styles.label}>Origin Country</span><div style={styles.value}>{selectedStudent.basicInfo.originCountry}</div></div>
                            </div>
                        </div>

                        <div style={styles.section}>
                            <h3 style={styles.sectionTitle}>2. Parents Information</h3>
                            <div style={styles.grid}>
                                <div><span style={styles.label}>Father Name</span><div style={styles.value}>{selectedStudent.parents.fatherName}</div></div>
                                <div><span style={styles.label}>Father Phone</span><div style={styles.value}>{selectedStudent.parents.fatherPhone}</div></div>
                                <div><span style={styles.label}>Father Occupation</span><div style={styles.value}>{selectedStudent.parents.fatherOccupation}</div></div>
                                <div><span style={styles.label}>Mother Name</span><div style={styles.value}>{selectedStudent.parents.motherName}</div></div>
                                <div><span style={styles.label}>Mother Phone</span><div style={styles.value}>{selectedStudent.parents.motherPhone}</div></div>
                                <div><span style={styles.label}>Mother Occupation</span><div style={styles.value}>{selectedStudent.parents.motherOccupation}</div></div>
                                <div><span style={styles.label}>Guardian Name</span><div style={styles.value}>{selectedStudent.parents.guardianName}</div></div>
                                <div><span style={styles.label}>Guardian Phone</span><div style={styles.value}>{selectedStudent.parents.guardianPhone}</div></div>
                            </div>
                        </div>

                        <div style={styles.section}>
                            <h3 style={styles.sectionTitle}>3. Address Information</h3>
                            <div style={styles.grid}>
                                <div><span style={styles.label}>Country</span><div style={styles.value}>{selectedStudent.address.country}</div></div>
                                <div><span style={styles.label}>State / Territory</span><div style={styles.value}>{selectedStudent.address.state}</div></div>
                                <div><span style={styles.label}>City Location</span><div style={styles.value}>{selectedStudent.address.city}</div></div>
                                <div><span style={styles.label}>Postal Code</span><div style={styles.value}>{selectedStudent.address.postalCode}</div></div>
                                <div style={{ gridColumn: 'span 4', marginTop: '4px' }}>
                                    <span style={styles.label}>Full Residential Address</span>
                                    <div style={styles.value}>{selectedStudent.address.fullAddress}</div>
                                </div>
                            </div>
                        </div>

                        <div style={styles.section}>
                            <h3 style={styles.sectionTitle}>4. Identity Information</h3>
                            <div style={styles.grid}>
                                <div><span style={styles.label}>Aadhaar Number</span><div style={styles.value}>{selectedStudent.identity.aadhaarNumber}</div></div>
                                <div><span style={styles.label}>Nationality</span><div style={styles.value}>{selectedStudent.identity.nationality}</div></div>
                                <div><span style={styles.label}>Citizenship Country</span><div style={styles.value}>{selectedStudent.identity.citizenshipCountry}</div></div>
                                <div><span style={styles.label}>Dual Citizenship Status</span><div style={styles.value}>{selectedStudent.identity.dualCitizenship}</div></div>
                                <div><span style={styles.label}>Second Citizenship</span><div style={styles.value}>{selectedStudent.identity.secondCitizenship}</div></div>
                            </div>
                        </div>

                        <div style={styles.section}>
                            <h3 style={styles.sectionTitle}>5. Passport Information</h3>
                            <div style={styles.grid}>
                                <div><span style={styles.label}>Passport Name</span><div style={styles.value}>{selectedStudent.passport.passportName}</div></div>
                                <div><span style={styles.label}>Passport Number</span><div style={styles.value}>{selectedStudent.passport.passportNumber}</div></div>
                                <div><span style={styles.label}>Issuing Authority</span><div style={styles.value}>{selectedStudent.passport.issuingAuthority}</div></div>
                                <div><span style={styles.label}>Place Of Issue</span><div style={styles.value}>{selectedStudent.passport.placeOfIssue}</div></div>
                                <div><span style={styles.label}>Issuing Country</span><div style={styles.value}>{selectedStudent.passport.issuingCountry}</div></div>
                                <div><span style={styles.label}>Issue Date</span><div style={styles.value}>{selectedStudent.passport.issueDate}</div></div>
                                <div><span style={styles.label}>Expiry Date</span><div style={styles.value}>{selectedStudent.passport.expiryDate}</div></div>
                            </div>
                        </div>

                        <div style={styles.section}>
                            <h3 style={styles.sectionTitle}>6. Academic Information</h3>
                            <div style={styles.grid}>
                                <div><span style={styles.label}>10th School</span><div style={styles.value}>{selectedStudent.academics.tenthSchool}</div></div>
                                <div><span style={styles.label}>10th Board</span><div style={styles.value}>{selectedStudent.academics.tenthBoard}</div></div>
                                <div><span style={styles.label}>10th Percentage</span><div style={styles.value}>{selectedStudent.academics.tenthPercentage}</div></div>
                                <div><span style={styles.label}>12th School</span><div style={styles.value}>{selectedStudent.academics.twelfthSchool}</div></div>
                                <div><span style={styles.label}>12th Board</span><div style={styles.value}>{selectedStudent.academics.twelfthBoard}</div></div>
                                <div><span style={styles.label}>12th Percentage</span><div style={styles.value}>{selectedStudent.academics.twelfthPercentage}</div></div>
                                <div style={{ gridColumn: 'span 2' }}><span style={styles.label}>Preferred Course Target</span><div style={styles.value}>{selectedStudent.academics.course}</div></div>
                            </div>
                        </div>

                        <div style={styles.section}>
                            <h3 style={styles.sectionTitle}>7. Uploaded Documents Documentation</h3>
                            <div style={styles.documentGrid}>
                                {selectedStudent.documents.map((doc) => (
                                    <div key={doc.id} style={styles.documentCard}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                            <span style={{ fontSize: '20px' }}>📄</span>
                                            <span style={{ fontSize: '13.5px', fontWeight: '600', color: '#112D32' }}>{doc.name}</span>
                                        </div>
                                        <div style={{ display: 'flex', gap: '6px' }}>
                                            <button
                                                style={{ ...styles.button, padding: '6px 12px', fontSize: '12px', backgroundColor: '#254E58' }}
                                                onClick={() => alert(`Reviewing document: ${doc.name}`)}
                                            >
                                                View
                                            </button>
                                            <button
                                                style={{ ...styles.button, padding: '6px 12px', fontSize: '12px', backgroundColor: '#4F4A41' }}
                                                onClick={() => alert(`Downloading archive entry: ${doc.name}`)}
                                            >
                                                Download
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div style={styles.section}>
                            <h3 style={styles.sectionTitle}>8. System Account Parameters</h3>
                            <div style={styles.grid}>
                                <div><span style={styles.label}>Registration Date</span><div style={styles.value}>{selectedStudent.accountInfo.registrationDate}</div></div>
                                <div><span style={styles.label}>Last Login Timestamp</span><div style={styles.value}>{selectedStudent.accountInfo.lastLogin}</div></div>
                                <div><span style={styles.label}>Profile Completion Metrics</span><div><span style={styles.badgeCompletion(selectedStudent.accountInfo.profileCompletion)}>{selectedStudent.accountInfo.profileCompletion}%</span></div></div>
                                <div><span style={styles.label}>Current Account Status</span><div><span style={styles.badgeStatus(selectedStudent.accountInfo.accountStatus)}>{selectedStudent.accountInfo.accountStatus}</span></div></div>
                            </div>
                        </div>

                        <div style={{ backgroundColor: '#F8FAFB', padding: '24px', borderRadius: '8px', border: '1px solid #EBF0F3' }}>
                            <h3 style={{ ...styles.sectionTitle, marginBottom: '14px' }}>Administrative Control Console</h3>

                            <div style={{ marginBottom: '16px', maxWidth: '300px' }}>
                                <label style={styles.label}>Override Account Status</label>
                                <select
                                    style={styles.select}
                                    value={localStatus}
                                    onChange={(e) => setLocalStatus(e.target.value)}
                                >
                                    <option value="Active">Active</option>
                                    <option value="Inactive">Inactive</option>
                                </select>
                            </div>

                            <div style={{ marginBottom: '20px' }}>
                                <label style={styles.label}>Internal System Audit Log Notes</label>
                                <textarea
                                    style={styles.textarea}
                                    placeholder="Provide precise execution documentation justification regarding this operational account state update override event..."
                                    value={localNotes}
                                    onChange={(e) => setLocalNotes(e.target.value)}
                                />
                            </div>

                            <div style={{ display: 'flex', gap: '12px' }}>
                                <button
                                    style={{ ...styles.button, backgroundColor: '#254E58', padding: '12px 24px' }}
                                    onClick={() => updateStudentStatus(selectedStudent.studentId, localStatus, localNotes)}
                                >
                                    Save Account Changes
                                </button>
                                <button
                                    style={{ ...styles.button, backgroundColor: '#4F4A41', padding: '12px 20px' }}
                                    onClick={() => setIsModalOpen(false)}
                                >
                                    Close Profile Window
                                </button>
                            </div>
                        </div>

                    </div>
                </div>
            )}

            {isDeleteModalOpen && studentToDelete && (
                <div
                    style={styles.modalOverlay}
                    onClick={() => {
                        setIsDeleteModalOpen(false);
                        setStudentToDelete(null);
                    }}
                >
                    <div style={styles.deleteModal} onClick={(e) => e.stopPropagation()}>
                        <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#991B1B', margin: '0 0 12px 0' }}>
                            Delete Student Account Record
                        </h3>
                        <p style={{ fontSize: '14px', color: '#4F4A41', margin: '0 0 24px 0', lineHeight: '1.5' }}>
                            Are you certain you want to purge <strong>{`${studentToDelete.basicInfo.firstName} ${studentToDelete.basicInfo.lastName}`}</strong> ({studentToDelete.studentId}) from the primary registers? This enterprise control action cannot be undone.
                        </p>
                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                            <button
                                style={{ ...styles.button, backgroundColor: '#4F4A41' }}
                                onClick={() => {
                                    setIsDeleteModalOpen(false);
                                    setStudentToDelete(null);
                                }}
                            >
                                Cancel Execution
                            </button>
                            <button
                                style={{ ...styles.button, backgroundColor: '#991B1B' }}
                                onClick={() => deleteStudent(studentToDelete.studentId)}
                            >
                                Confirm Destructive Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}