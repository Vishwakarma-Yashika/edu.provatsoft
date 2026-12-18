import React, { useState } from 'react';

export default function CourseManagement() {
    // --- PRODUCTION MOCK DATA ---
    const initialUniversities = [
        'Sharda University',
        'ProvatSoft International University',
        'Brainware University',
        'Amity University'
    ];

    const initialCourses = [
        {
            id: 'CRS-101',
            name: 'Bachelor of Computer Applications (BCA)',
            university: 'Sharda University',
            department: 'School of Engineering and Technology',
            duration: '3 Years (6 Semesters)',
            eligibility: '10+2 with minimum 50% aggregate marks (Mathematics preferred)',
            fees: '₹ 1,50,000 / Year',
            description: 'Focuses on software development, database engines, and modern web architectures to prepare IT professionals.'
        },
        {
            id: 'CRS-102',
            name: 'M.Tech in Computer Science & Engineering',
            university: 'ProvatSoft International University',
            department: 'Department of Computing Sciences',
            duration: '2 Years (4 Semesters)',
            eligibility: 'B.E./B.Tech in CSE/IT with valid GATE score or entrance clearance',
            fees: '₹ 1,25,000 / Semester',
            description: 'Advanced track covering cloud computing architecture, machine learning systems, and enterprise application design.'
        },
        {
            id: 'CRS-103',
            name: 'Master of Business Administration (MBA)',
            university: 'Amity University',
            department: 'School of Business Studies',
            duration: '2 Years (4 Semesters)',
            eligibility: 'Graduation with minimum 50% aggregate plus competitive management test scores',
            fees: '₹ 3,20,000 / Year',
            description: 'An immersive development program focusing on corporate strategy, operational management, and global resource logistics.'
        }
    ];

    // --- STATE MANAGEMENT ---
    const [courses, setCourses] = useState(initialCourses);
    const [isEditMode, setIsEditMode] = useState(false);
    const [viewingCourse, setViewingCourse] = useState(null);

    const initialFormState = {
        id: '',
        name: '',
        university: initialUniversities[0],
        department: '',
        duration: '',
        eligibility: '',
        fees: '',
        description: ''
    };

    const [formData, setFormData] = useState(initialFormState);

    // --- CRUD HANDLERS ---
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleCreateOrUpdate = (e) => {
        e.preventDefault();
        if (isEditMode) {
            // Update Mode
            setCourses(prev => prev.map(c => c.id === formData.id ? { ...formData } : c));
            setIsEditMode(false);
        } else {
            // Create Mode
            const newCourse = {
                ...formData,
                id: `CRS-${Math.floor(100 + Math.random() * 900)}`
            };
            setCourses(prev => [newCourse, ...prev]);
        }
        setFormData(initialFormState);
        setViewingCourse(null);
    };

    const handleEditInit = (course) => {
        setFormData({ ...course });
        setIsEditMode(true);
        setViewingCourse(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you certain you want to remove this course from the public system mapping?')) {
            setCourses(prev => prev.filter(c => c.id !== id));
            if (formData.id === id) {
                setFormData(initialFormState);
                setIsEditMode(false);
            }
            if (viewingCourse?.id === id) {
                setViewingCourse(null);
            }
        }
    };

    const handleCancelForm = () => {
        setFormData(initialFormState);
        setIsEditMode(false);
    };

    // --- SAAS UI DESIGN PALETTE ---
    const theme = {
        primary: '#254E58',
        primaryLight: '#88BDBC',
        darkAccent: '#112D32',
        bg: '#F8FAFB',
        white: '#FFFFFF',
        border: '#E1E8ED',
        textMain: '#1F3A40',
        textMuted: '#657786',
        tableHeaderBg: '#F1F5F7',
        danger: '#EF4444',
        dangerBg: '#FEE2E2'
    };

    const styles = {
        page: {
            padding: '40px 20px',
            background: theme.bg,
            minHeight: '100vh',
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            color: theme.textMain,
            boxSizing: 'border-box'
        },
        container: {
            maxWidth: '1100px',
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '28px'
        },
        headerArea: {
            borderBottom: `1px solid ${theme.border}`,
            paddingBottom: '20px'
        },
        title: {
            fontSize: '26px',
            fontWeight: '800',
            color: theme.darkAccent,
            margin: '0 0 4px 0',
            letterSpacing: '-0.5px'
        },
        subtext: {
            fontSize: '14px',
            color: theme.textMuted,
            margin: 0
        },
        layoutGrid: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '28px',
            alignItems: 'start'
        },
        card: {
            background: theme.white,
            padding: '24px',
            borderRadius: '14px',
            border: `1px solid ${theme.border}`,
            boxShadow: '0 4px 14px rgba(17, 45, 50, 0.02)'
        },
        sectionHeading: {
            fontSize: '13px',
            fontWeight: '700',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            color: theme.primary,
            marginTop: '0',
            marginBottom: '18px',
            paddingBottom: '6px',
            borderBottom: `2px solid ${theme.primaryLight}`,
            display: 'inline-block'
        },
        formGroup: {
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
            marginBottom: '14px'
        },
        formRow: {
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '14px'
        },
        label: {
            fontSize: '11px',
            fontWeight: '600',
            color: theme.textMuted,
            textTransform: 'uppercase'
        },
        input: {
            width: '100%',
            padding: '10px 12px',
            border: `1px solid ${theme.border}`,
            borderRadius: '8px',
            fontSize: '13.5px',
            color: theme.textMain,
            outline: 'none',
            boxSizing: 'border-box',
            background: theme.white
        },
        textarea: {
            width: '100%',
            padding: '10px 12px',
            border: `1px solid ${theme.border}`,
            borderRadius: '8px',
            fontSize: '13.5px',
            color: theme.textMain,
            outline: 'none',
            boxSizing: 'border-box',
            height: '80px',
            resize: 'none',
            fontFamily: 'inherit'
        },
        btnPrimary: {
            padding: '10px 20px',
            background: theme.primary,
            color: theme.white,
            border: 'none',
            borderRadius: '8px',
            fontSize: '13px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'opacity 0.2s'
        },
        btnSecondary: {
            padding: '10px 20px',
            background: theme.white,
            color: theme.textMain,
            border: `1px solid ${theme.border}`,
            borderRadius: '8px',
            fontSize: '13px',
            fontWeight: '600',
            cursor: 'pointer'
        },
        tableWrapper: {
            background: theme.white,
            borderRadius: '14px',
            border: `1px solid ${theme.border}`,
            boxShadow: '0 4px 14px rgba(17, 45, 50, 0.02)',
            overflow: 'hidden'
        },
        table: {
            width: '100%',
            borderCollapse: 'collapse',
            textAlign: 'left'
        },
        th: {
            padding: '14px 18px',
            background: theme.tableHeaderBg,
            color: theme.darkAccent,
            fontSize: '11px',
            fontWeight: '700',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            borderBottom: `1px solid ${theme.border}`
        },
        td: {
            padding: '16px 18px',
            borderBottom: `1px solid ${theme.border}`,
            fontSize: '13.5px',
            color: theme.textMain,
            verticalAlign: 'middle'
        },
        uniTag: {
            display: 'inline-block',
            padding: '4px 10px',
            background: '#EBF5F5',
            color: theme.primary,
            borderRadius: '6px',
            fontSize: '12px',
            fontWeight: '600 border'
        },
        actionFlex: {
            display: 'flex',
            gap: '8px',
            justifyContent: 'flex-end'
        },
        btnAction: {
            background: 'none',
            border: 'none',
            fontSize: '12px',
            fontWeight: '600',
            cursor: 'pointer',
            padding: '4px 8px',
            borderRadius: '4px'
        },
        viewBoxBlock: {
            background: theme.bg,
            padding: '14px',
            borderRadius: '8px',
            marginBottom: '10px',
            border: '1px solid #F1F5F9'
        }
    };

    return (
        <div style={styles.page}>
            <div style={styles.container}>

                {/* --- 1. HEADER SECTION --- */}
                <div style={styles.headerArea}>
                    <h1 style={styles.title}>Course Management</h1>
                    <p style={styles.subtext}>Manage university courses displayed in student explore section</p>
                </div>

                <div style={styles.layoutGrid}>

                    {/* --- 2. ADD / EDIT COURSE FORM --- */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                        <div style={styles.card}>
                            <h3 style={styles.sectionHeading}>
                                {isEditMode ? '⚙️ Edit Selected Course' : '➕ Add New Academic Course'}
                            </h3>

                            <form onSubmit={handleCreateOrUpdate} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                                <div style={styles.formGroup}>
                                    <label style={styles.label}>Course Complete Title</label>
                                    <input
                                        style={styles.input}
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        placeholder="e.g. Master of Computer Applications (MCA)"
                                        required
                                    />
                                </div>

                                <div style={styles.formGroup}>
                                    <label style={styles.label}>Assigned University Node</label>
                                    <select
                                        style={styles.input}
                                        name="university"
                                        value={formData.university}
                                        onChange={handleInputChange}
                                    >
                                        {initialUniversities.map((uni, idx) => (
                                            <option key={idx} value={uni}>{uni}</option>
                                        ))}
                                    </select>
                                </div>

                                <div style={styles.formGroup}>
                                    <label style={styles.label}>Academic Department Branch</label>
                                    <input
                                        style={styles.input}
                                        type="text"
                                        name="department"
                                        value={formData.department}
                                        onChange={handleInputChange}
                                        placeholder="e.g. School of Computing Sciences"
                                        required
                                    />
                                </div>

                                <div style={styles.formRow}>
                                    <div style={styles.formGroup}>
                                        <label style={styles.label}>Duration Spectrum</label>
                                        <input
                                            style={styles.input}
                                            type="text"
                                            name="duration"
                                            value={formData.duration}
                                            onChange={handleInputChange}
                                            placeholder="e.g. 3 Years (6 Semesters)"
                                            required
                                        />
                                    </div>
                                    <div style={styles.formGroup}>
                                        <label style={styles.label}>Annual / Semester Fees</label>
                                        <input
                                            style={styles.input}
                                            type="text"
                                            name="fees"
                                            value={formData.fees}
                                            onChange={handleInputChange}
                                            placeholder="e.g. ₹ 90,000 / Year"
                                            required
                                        />
                                    </div>
                                </div>

                                <div style={styles.formGroup}>
                                    <label style={styles.label}>Academic Entry Eligibility Guidelines</label>
                                    <input
                                        style={styles.input}
                                        type="text"
                                        name="eligibility"
                                        value={formData.eligibility}
                                        onChange={handleInputChange}
                                        placeholder="e.g. 10+2 with minimum 50% aggregate marks"
                                        required
                                    />
                                </div>

                                <div style={styles.formGroup}>
                                    <label style={styles.label}>Program Short Abstract Summary</label>
                                    <textarea
                                        style={styles.textarea}
                                        name="description"
                                        value={formData.description}
                                        onChange={handleInputChange}
                                        placeholder="Write summary details about core subjects, focus tracks, or career horizons..."
                                        required
                                    />
                                </div>

                                <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                                    {isEditMode && (
                                        <button type="button" style={styles.btnSecondary} onClick={handleCancelForm}>
                                            Cancel
                                        </button>
                                    )}
                                    <button type="submit" style={styles.btnPrimary}>
                                        {isEditMode ? '🔄 Update Course Data' : '💾 Save Course Entry'}
                                    </button>
                                </div>
                            </form>
                        </div>

                        {/* --- COMPACT READ-ONLY DESCRIPTIVE PREVIEW SUB-CARD --- */}
                        {viewingCourse && (
                            <div style={{ ...styles.card, borderLeft: `4px solid ${theme.primaryLight}` }}>
                                <div style={{ display: 'flex', justifyContext: 'space-between', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                                    <h3 style={{ ...styles.sectionHeading, margin: 0 }}>🔍 Full Course Profile Preview</h3>
                                    <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: theme.textMuted, fontWeight: '700' }} onClick={() => setViewingCourse(null)}>✕</button>
                                </div>
                                <div style={{ fontSize: '15px', fontWeight: '700', color: theme.darkAccent, marginBottom: '6px' }}>{viewingCourse.name}</div>
                                <div style={{ fontSize: '12px', color: theme.textMuted, marginBottom: '14px' }}>Mapped to: <strong>{viewingCourse.university}</strong></div>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                    <div style={styles.viewBoxBlock}>
                                        <span style={styles.label}>Department Location</span>
                                        <div style={{ fontSize: '13px', fontWeight: '500' }}>{viewingCourse.department}</div>
                                    </div>
                                    <div style={styles.viewBoxBlock}>
                                        <span style={styles.label}>Academic Minimum Eligibility</span>
                                        <div style={{ fontSize: '13px', fontWeight: '500', lineHeight: '1.4' }}>{viewingCourse.eligibility}</div>
                                    </div>
                                    <div style={styles.viewBoxBlock}>
                                        <span style={styles.label}>Syllabus Core Focus Abstract</span>
                                        <div style={{ fontSize: '13px', fontWeight: '500', lineHeight: '1.4', color: theme.textMain }}>{viewingCourse.description}</div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* --- 3. COURSE LIST SECTION (TABLE) --- */}
                    <div style={{ ...styles.tableWrapper, gridColumn: 'span 1' }}>
                        <table style={styles.table}>
                            <thead>
                                <tr>
                                    <th style={styles.th}>Course Metrics</th>
                                    <th style={styles.th}>Assigned University</th>
                                    <th style={styles.th}>Timeline & Tuition</th>
                                    <th style={{ ...styles.th, textAlign: 'right' }}>Management Operations</th>
                                </tr>
                            </thead>
                            <tbody>
                                {courses.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" style={{ ...styles.td, textAlign: 'center', padding: '40px', color: theme.textMuted, fontStyle: 'italic' }}>
                                            No configured courses found inside the database pool. Create one above to initiate indexing.
                                        </td>
                                    </tr>
                                ) : (
                                    courses.map((course) => (
                                        <tr key={course.id}>
                                            <td style={styles.td}>
                                                <div style={{ fontWeight: '700', color: theme.darkAccent, fontSize: '14px' }}>{course.name}</div>
                                                <div style={{ fontSize: '11px', color: theme.textMuted, marginTop: '2px' }}>ID: {course.id} • {course.department}</div>
                                            </td>
                                            <td style={styles.td}>
                                                <span style={styles.uniTag}>🏢 {course.university}</span>
                                            </td>
                                            <td style={styles.td}>
                                                <div style={{ fontWeight: '600', fontSize: '13px' }}>{course.duration}</div>
                                                <div style={{ fontSize: '12px', color: theme.primary, marginTop: '2px', fontWeight: '500' }}>{course.fees}</div>
                                            </td>
                                            <td style={styles.td}>
                                                {/* --- 4. ACTIONS PER COURSE --- */}
                                                <div style={styles.actionFlex}>
                                                    <button
                                                        style={{ ...styles.btnAction, color: theme.primary, background: '#F0F4F5' }}
                                                        onClick={() => setViewingCourse(course)}
                                                        title="Inspect complete course mapping profile"
                                                    >
                                                        View
                                                    </button>
                                                    <button
                                                        style={{ ...styles.btnAction, color: theme.darkAccent, background: '#EBF5F5' }}
                                                        onClick={() => handleEditInit(course)}
                                                        title="Trigger inline modification layer"
                                                    >
                                                        Edit
                                                    </button>
                                                    <button
                                                        style={{ ...styles.btnAction, color: theme.danger, background: theme.dangerBg }}
                                                        onClick={() => handleDelete(course.id)}
                                                        title="Purge row record out of system registry"
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                </div>
            </div>
        </div>
    );
}