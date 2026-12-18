import React, { useState } from 'react';

export default function UniversityProfile() {
    // --- STATE MANAGEMENT ---
    const [isEditMode, setIsEditMode] = useState(false); // Default to clean, read-only view mode

    // Real-world reference details based on Sharda University generalized for global/infrastructure focus
    const [profileData, setProfileData] = useState({
        universityName: 'Sharda University',
        tagline: 'Beyond Boundaries: Experiential learning with a global focus',
        city: 'Greater Noida',
        state: 'Uttar Pradesh',
        type: 'Private',
        establishedYear: '2009',
        naacRating: 'A+',
        rating: '4.4',
        reviewsCount: '1240',
        aboutText: 'Sharda University is a leading multi-disciplinary institution known for its high-quality education and focus on research and innovation. It hosts a diverse community of students from over 95+ countries, providing a truly global learning environment.',
        feeStructureOverview: 'Annual tuition ranges from ₹1,20,000 to ₹3,50,000 depending on the technical, medical, or humanities stream. Academic registration fees, security deposits, and examination charges are processed under standardized schedules.',
        eligibilityCriteria: 'General admission requires minimum 50-60% aggregate marks in preceding qualifying examinations. Specific professional programs require clearance of state/national level entrance tests or interview evaluations.',
        infrastructureDetails: 'A world-class 63-acre pristine campus featuring fully digitized smart classrooms, state-of-the-art research laboratories, a centrally air-conditioned multi-floor library, comprehensive residential hostels, and advanced sports complexes.'
    });

    const [formData, setFormData] = useState({ ...profileData });
    const [showBannerNotice, setShowBannerNotice] = useState(false);

    // --- HANDLERS ---
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = (e) => {
        e.preventDefault();
        setProfileData({ ...formData });
        setIsEditMode(false);
        setShowBannerNotice(true); // Trigger the super admin workflow notification
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // --- THEME COLOR PALETTE ---
    const theme = {
        primary: '#254E58',
        primaryLight: '#88BDBC',
        darkAccent: '#112D32',
        bg: '#F8FAFB',
        white: '#FFFFFF',
        border: '#E1E8ED',
        textMain: '#1F3A40',
        textMuted: '#657786',
        amber: '#F59E0B',
        emerald: '#10B981',
        emeraldBg: '#D1FAE5',
        infoBg: '#EFF6FF',
        infoBorder: '#BFDBFE',
        infoText: '#1E40AF'
    };

    // --- INLINE STYLES ---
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
            maxWidth: '850px',
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '24px'
        },
        topBar: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: theme.white,
            padding: '12px 24px',
            borderRadius: '12px',
            border: `1px solid ${theme.border}`,
            boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
        },
        modeText: {
            fontSize: '12px',
            fontWeight: '700',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            color: theme.textMuted
        },
        btnToggle: {
            padding: '8px 16px',
            background: theme.primary,
            color: theme.white,
            border: 'none',
            borderRadius: '8px',
            fontSize: '13px',
            fontWeight: '600',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
        },
        btnSecondary: {
            padding: '8px 16px',
            background: theme.white,
            color: theme.textMain,
            border: `1px solid ${theme.border}`,
            borderRadius: '8px',
            fontSize: '13px',
            fontWeight: '600',
            cursor: 'pointer'
        },
        workflowNotice: {
            background: theme.infoBg,
            border: `1px solid ${theme.infoBorder}`,
            color: theme.infoText,
            padding: '14px 20px',
            borderRadius: '12px',
            fontSize: '13px',
            lineHeight: '1.5',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
        },
        card: {
            background: theme.white,
            padding: '28px',
            borderRadius: '16px',
            border: `1px solid ${theme.border}`,
            boxShadow: '0 4px 12px rgba(17, 45, 50, 0.02)'
        },
        banner: {
            background: `linear-gradient(135deg, ${theme.darkAccent} 0%, ${theme.primary} 100%)`,
            padding: '32px',
            borderRadius: '16px',
            color: theme.white,
            position: 'relative',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '20px',
            boxShadow: '0 4px 20px rgba(17, 45, 50, 0.08)'
        },
        tag: {
            display: 'inline-block',
            padding: '4px 10px',
            background: 'rgba(255,255,255,0.12)',
            borderRadius: '20px',
            fontSize: '11px',
            fontWeight: '600',
            textTransform: 'uppercase',
            color: theme.primaryLight,
            marginBottom: '12px'
        },
        bannerTitle: {
            fontSize: '26px',
            fontWeight: '800',
            margin: '0 0 6px 0',
            letterSpacing: '-0.5px'
        },
        bannerTagline: {
            fontSize: '14px',
            color: '#CBD5E1',
            margin: '0 0 16px 0',
            fontWeight: '300',
            fontStyle: 'italic'
        },
        metaFlex: {
            display: 'flex',
            gap: '16px',
            fontSize: '12px',
            color: '#E2E8F0',
            flexWrap: 'wrap'
        },
        ratingBlock: {
            background: 'rgba(255,255,255,0.1)',
            padding: '12px',
            borderRadius: '12px',
            textAlign: 'center',
            border: '1px solid rgba(255,255,255,0.1)',
            minWidth: '80px'
        },
        gridLayout: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px'
        },
        sectionHeading: {
            fontSize: '13px',
            fontWeight: '700',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            color: theme.primary,
            marginTop: '0',
            marginBottom: '16px',
            paddingBottom: '6px',
            borderBottom: `2px solid ${theme.primaryLight}`,
            display: 'inline-block'
        },
        fieldBlock: {
            marginBottom: '18px'
        },
        fieldLabel: {
            display: 'block',
            fontSize: '11px',
            fontWeight: '600',
            color: theme.textMuted,
            textTransform: 'uppercase',
            marginBottom: '6px'
        },
        fieldVal: {
            fontSize: '14px',
            fontWeight: '500',
            lineHeight: '1.5',
            color: theme.textMain
        },
        badgeNaac: {
            display: 'inline-block',
            padding: '2px 6px',
            background: theme.emeraldBg,
            color: theme.emerald,
            fontWeight: '700',
            fontSize: '12px',
            borderRadius: '4px',
            marginTop: '4px'
        },
        input: {
            width: '100%',
            padding: '10px 12px',
            border: `1px solid ${theme.border}`,
            borderRadius: '8px',
            fontSize: '14px',
            color: theme.textMain,
            outline: 'none',
            boxSizing: 'border-box'
        },
        textarea: {
            width: '100%',
            padding: '10px 12px',
            border: `1px solid ${theme.border}`,
            borderRadius: '8px',
            fontSize: '14px',
            color: theme.textMain,
            outline: 'none',
            boxSizing: 'border-box',
            height: '90px',
            resize: 'none',
            fontFamily: 'inherit'
        },
        formGroup: {
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
            marginBottom: '16px'
        },
        formRow: {
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '16px'
        }
    };

    return (
        <div style={styles.page}>
            <div style={styles.container}>

                {/* --- DYNAMIC VERIFICATION STATUS ALERT --- */}
                {showBannerNotice && (
                    <div style={styles.workflowNotice}>
                        <span>ℹ️ <strong>Status Update Sent:</strong> Your profile modifications have been compiled and sent to the <strong>Super Admin</strong>. The live profile updates will reflect immediately upon verification approval.</span>
                        <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: theme.infoText, fontWeight: '700' }} onClick={() => setShowBannerNotice(false)}>✕</button>
                    </div>
                )}

                {/* --- ADMINISTRATIVE CONTROL TOOLBAR --- */}
                <div style={styles.topBar}>
                    <div style={styles.modeText}>
                        Profile Mode: <span style={{ color: isEditMode ? theme.primary : theme.emerald }}>{isEditMode ? 'Editing Form' : 'Institution Registry'}</span>
                    </div>
                    {isEditMode ? (
                        <button style={styles.btnSecondary} onClick={() => setIsEditMode(false)}>Cancel View</button>
                    ) : (
                        <button style={styles.btnToggle} onClick={() => { setFormData({ ...profileData }); setIsEditMode(true); }}>
                            ✏️ Edit Profile Data
                        </button>
                    )}
                </div>

                {/* ========================================================================= */}
                {/* ============================ 1. FORM MODE =============================== */}
                {/* ========================================================================= */}
                {isEditMode ? (
                    <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

                        <div style={styles.card}>
                            <h3 style={styles.sectionHeading}>1. Primary Header Branding</h3>
                            <div style={styles.formGroup}>
                                <label style={styles.fieldLabel}>Official University Name</label>
                                <input style={styles.input} type="text" name="universityName" value={formData.universityName} onChange={handleInputChange} required />
                            </div>
                            <div style={styles.formGroup}>
                                <label style={styles.fieldLabel}>University Tagline / Mission Statement</label>
                                <input style={styles.input} type="text" name="tagline" value={formData.tagline} onChange={handleInputChange} />
                            </div>
                            <div style={styles.formRow}>
                                <div style={styles.formGroup}>
                                    <label style={styles.fieldLabel}>City</label>
                                    <input style={styles.input} type="text" name="city" value={formData.city} onChange={handleInputChange} required />
                                </div>
                                <div style={styles.formGroup}>
                                    <label style={styles.fieldLabel}>State</label>
                                    <input style={styles.input} type="text" name="state" value={formData.state} onChange={handleInputChange} required />
                                </div>
                            </div>
                        </div>

                        <div style={styles.card}>
                            <h3 style={styles.sectionHeading}>2. Basic Operational Metadata</h3>
                            <div style={styles.formRow}>
                                <div style={styles.formGroup}>
                                    <label style={styles.fieldLabel}>Classification Type (Private / Government / Deemed)</label>
                                    <input style={styles.input} type="text" name="type" value={formData.type} onChange={handleInputChange} />
                                </div>
                                <div style={styles.formGroup}>
                                    <label style={styles.fieldLabel}>Established Year</label>
                                    <input style={styles.input} type="number" name="establishedYear" value={formData.establishedYear} onChange={handleInputChange} />
                                </div>
                            </div>
                            <div style={{ ...styles.formRow, gridTemplateColumns: '1fr 1fr 1fr' }}>
                                <div style={styles.formGroup}>
                                    <label style={styles.fieldLabel}>NAAC Accreditation Status</label>
                                    <input style={styles.input} type="text" name="naacRating" value={formData.naacRating} onChange={handleInputChange} />
                                </div>
                                <div style={styles.formGroup}>
                                    <label style={styles.fieldLabel}>Rating Score</label>
                                    <input style={styles.input} type="number" step="0.1" name="rating" value={formData.rating} onChange={handleInputChange} />
                                </div>
                                <div style={styles.formGroup}>
                                    <label style={styles.fieldLabel}>Total Reviews Count</label>
                                    <input style={styles.input} type="number" name="reviewsCount" value={formData.reviewsCount} onChange={handleInputChange} />
                                </div>
                            </div>
                        </div>

                        <div style={styles.card}>
                            <h3 style={styles.sectionHeading}>3. Institutional Documentation Profile</h3>
                            <div style={styles.formGroup}>
                                <label style={styles.fieldLabel}>About / Overview Narrative</label>
                                <textarea style={styles.textarea} name="aboutText" value={formData.aboutText} onChange={handleInputChange}></textarea>
                            </div>
                            <div style={styles.formGroup}>
                                <label style={styles.fieldLabel}>General Eligibility Standard Criteria</label>
                                <textarea style={styles.textarea} name="eligibilityCriteria" value={formData.eligibilityCriteria} onChange={handleInputChange}></textarea>
                            </div>
                            <div style={styles.formGroup}>
                                <label style={styles.fieldLabel}>Fee Structure Overview</label>
                                <textarea style={styles.textarea} name="feeStructureOverview" value={formData.feeStructureOverview} onChange={handleInputChange}></textarea>
                            </div>
                            <div style={styles.formGroup}>
                                <label style={styles.fieldLabel}>Campus Infrastructure & Resources Details</label>
                                <textarea style={styles.textarea} name="infrastructureDetails" value={formData.infrastructureDetails} onChange={handleInputChange}></textarea>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                            <button type="button" style={styles.btnSecondary} onClick={() => setIsEditMode(false)}>Discard</button>
                            <button type="submit" style={{ ...styles.btnToggle, background: theme.primary }}>📤 Save & Send For Verification</button>
                        </div>

                    </form>
                ) : (

                    /* ========================================================================= */
                    /* ============================ 2. VIEW MODE =============================== */
                    /* ========================================================================= */
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

                        {/* PORTAL STYLE HERO BRAND DISPLAY BANNER */}
                        <div style={styles.banner}>
                            <div>
                                <span style={styles.tag}>🏛️ {profileData.type} Institution</span>
                                <h1 style={styles.bannerTitle}>{profileData.universityName}</h1>
                                <p style={styles.bannerTagline}>"{profileData.tagline}"</p>
                                <div style={styles.metaFlex}>
                                    <span>📍 {profileData.city}, {profileData.state}</span>
                                    <span>📅 Estd. {profileData.establishedYear}</span>
                                    <span>🏅 NAAC Status: {profileData.naacRating}</span>
                                </div>
                            </div>
                            <div style={styles.ratingBlock}>
                                <div style={{ fontSize: '22px', fontWeight: '800', color: theme.amber }}>⭐ {profileData.rating}</div>
                                <div style={{ fontSize: '10px', textTransform: 'uppercase', marginTop: '2px', color: '#E2E8F0' }}>
                                    {profileData.reviewsCount} Reviews
                                </div>
                            </div>
                        </div>

                        {/* ADMISSION-PAGE STYLE TWO-COLUMN DETAILS CONTAINER */}
                        <div style={styles.gridLayout}>

                            {/* LEFT SIDE PANEL: BASIC CLASSIFICATIONS */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                                <div style={styles.card}>
                                    <h3 style={styles.sectionHeading}>Basic Details</h3>
                                    <div style={styles.fieldBlock}>
                                        <span style={styles.fieldLabel}>Accreditation Grade</span>
                                        <span style={styles.badgeNaac}>NAAC {profileData.naacRating} Certified</span>
                                    </div>
                                    <div style={styles.fieldBlock}>
                                        <span style={styles.fieldLabel}>University Model</span>
                                        <div style={{ ...styles.fieldVal, fontWeight: '600' }}>{profileData.type} Governance Sector</div>
                                    </div>
                                    <div style={styles.fieldBlock}>
                                        <span style={styles.fieldLabel}>Established Operations</span>
                                        <div style={styles.fieldVal}>Year {profileData.establishedYear}</div>
                                    </div>
                                </div>

                                <div style={styles.card}>
                                    <h3 style={styles.sectionHeading}>Ratings & Metrics</h3>
                                    <div style={{ fontSize: '32px', fontWeight: '800', color: theme.darkAccent }}>
                                        {profileData.rating} <span style={{ fontSize: '14px', color: theme.textMuted, fontWeight: '400' }}>/ 5.0</span>
                                    </div>
                                    <p style={{ fontSize: '12px', color: theme.textMuted, marginTop: '6px', lineHeight: '1.4' }}>
                                        Institutional score index compiled based on verified evaluation records from {profileData.reviewsCount} active platform reviews.
                                    </p>
                                </div>
                            </div>

                            {/* RIGHT SIDE PANEL: DETAILED COMPREHENSIVE TEXT INFRASTRUCTURE BLOCKS */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', flex: 1 }}>

                                <div style={styles.card}>
                                    <h3 style={styles.sectionHeading}>College Info & Overview</h3>
                                    <p style={styles.fieldVal}>{profileData.aboutText}</p>
                                </div>

                                <div style={styles.card}>
                                    <h3 style={styles.sectionHeading}>Academic Eligibility Overview</h3>
                                    <p style={styles.fieldVal}>{profileData.eligibilityCriteria}</p>
                                </div>

                                <div style={styles.card}>
                                    <h3 style={styles.sectionHeading}>Standard Fee Structures</h3>
                                    <p style={styles.fieldVal}>{profileData.feeStructureOverview}</p>
                                </div>

                                <div style={styles.card}>
                                    <h3 style={styles.sectionHeading}>Campus Infrastructure</h3>
                                    <p style={styles.fieldVal}>{profileData.infrastructureDetails}</p>
                                </div>

                            </div>

                        </div>

                    </div>
                )}

            </div>
        </div>
    );
}