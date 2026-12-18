import React, { useState } from "react";

const ApplicationManagement = () => {
    const [selectedApp, setSelectedApp] = useState(null);
    const [search, setSearch] = useState("");
    const [documentNotes, setDocumentNotes] = useState({});

    // Robust Production Mock Data containing complete university details
    const [applications, setApplications] = useState([
        {
            id: "APP-1001",
            name: "Arjun Menon",
            email: "arjun.menon@outlook.com",
            phone: "+91 98456 12301",
            dob: "2004-05-14",
            gender: "Male",
            address: "42, Tech Park Residency, Sector 4, Bangalore, KA - 560001",
            parentName: "K. R. Menon",
            parentContact: "+91 98456 99887",
            program: "B.Tech CSE",
            department: "School of Engineering & Technology",
            qualification: "Higher Secondary (12th Grade)",
            institution: "National Public School",
            passingYear: "2026",
            score: "94.2%",
            date: "2026-06-10",
            status: "Under Review",
            timelineStep: 2, // 1: Submitted, 2: Under Review, 3: Sent to Super Admin, 4: Final Decision
            documents: [
                { id: "id_proof", name: "ID Proof (Aadhaar/Passport)", status: "Verified", preview: "aadhaar_card_masked.pdf" },
                { id: "mark_10", name: "10th Marksheet", status: "Verified", preview: "10th_boards_final.pdf" },
                { id: "mark_12", name: "12th Marksheet", status: "Pending", preview: "12th_provisional_score.pdf" },
                { id: "deg_cert", name: "Degree Certificate", status: "Pending", preview: "not_applicable.pdf" },
                { id: "photo", name: "Passport Size Photograph", status: "Verified", preview: "arjun_avatar.jpg" },
            ],
        },
        {
            id: "APP-1002",
            name: "Sara Nair",
            email: "sara.nair@gmail.com",
            phone: "+91 91234 56789",
            dob: "2003-11-22",
            gender: "Female",
            address: "Flat 304, Green Meadows, Sunrise Avenue, Kochi, KL - 682021",
            parentName: "M. N. Nair",
            parentContact: "+91 91234 99112",
            program: "MBA International Business",
            department: "School of Business Studies",
            qualification: "Bachelor of Business Administration (BBA)",
            institution: "Loyola College of Commerce",
            passingYear: "2025",
            score: "8.92 CGPA",
            date: "2026-06-09",
            status: "Final Decision",
            timelineStep: 4,
            documents: [
                { id: "id_proof", name: "ID Proof (Aadhaar/Passport)", status: "Verified", preview: "passport_scan.pdf" },
                { id: "mark_10", name: "10th Marksheet", status: "Verified", preview: "10th_cert.pdf" },
                { id: "mark_12", name: "12th Marksheet", status: "Verified", preview: "12th_cert.pdf" },
                { id: "deg_cert", name: "Degree Certificate", status: "Verified", preview: "bba_degree.pdf" },
                { id: "photo", name: "Passport Size Photograph", status: "Verified", preview: "sara_profile.jpg" },
            ],
        },
        {
            id: "APP-1003",
            name: "Rahul Das",
            email: "rahul.das@yahoo.com",
            phone: "+91 88776 55443",
            dob: "2004-02-03",
            gender: "Male",
            address: "H-12, Salt Lake, Block CL, Kolkata, WB - 700091",
            parentName: "Sanjoy Das",
            parentContact: "+91 88776 11223",
            program: "B.Sc IT & Systems",
            department: "School of Computing Science",
            qualification: "Higher Secondary (12th Grade)",
            institution: "St. Xavier's Senior Secondary School",
            passingYear: "2026",
            score: "58.0%",
            date: "2026-06-08",
            status: "Rejected",
            timelineStep: 4,
            documents: [
                { id: "id_proof", name: "ID Proof (Aadhaar/Passport)", status: "Verified", preview: "aadhaar_scan.pdf" },
                { id: "mark_10", name: "10th Marksheet", status: "Verified", preview: "board_10.pdf" },
                { id: "mark_12", name: "12th Marksheet", status: "Rejected", preview: "tampered_12th_marksheet.pdf" },
                { id: "deg_cert", name: "Degree Certificate", status: "Pending", preview: "na.pdf" },
                { id: "photo", name: "Passport Size Photograph", status: "Verified", preview: "rahul_img.jpg" },
            ],
        }
    ]);

    const filtered = applications.filter(
        (a) =>
            a.name.toLowerCase().includes(search.toLowerCase()) ||
            a.id.toLowerCase().includes(search.toLowerCase())
    );

    const handleUpdateDocStatus = (appId, docId, nextStatus) => {
        setApplications(prev => prev.map(app => {
            if (app.id === appId) {
                return {
                    ...app,
                    documents: app.documents.map(d => d.id === docId ? { ...d, status: nextStatus } : d)
                };
            }
            return app;
        }));
        setSelectedApp(prev => ({
            ...prev,
            documents: prev.documents.map(d => d.id === docId ? { ...d, status: nextStatus } : d)
        }));
    };

    const handleUpdateAppStatus = (appId, nextStatus, stepValue) => {
        setApplications(prev => prev.map(app => {
            if (app.id === appId) {
                return { ...app, status: nextStatus, timelineStep: stepValue };
            }
            return app;
        }));
        setSelectedApp(prev => ({ ...prev, status: nextStatus, timelineStep: stepValue }));
    };

    const handleNoteChange = (docId, value) => {
        setDocumentNotes(prev => ({ ...prev, [docId]: value }));
    };

    const theme = {
        primary: "#254E58",
        primaryLight: "#88BDBC",
        darkAccent: "#112D32",
        bg: "#F8FAFB",
        white: "#FFFFFF",
        border: "#E1E8ED",
        textMain: "#1F3A40",
        textMuted: "#657786",
        success: "#10B981",
        warning: "#F59E0B",
        danger: "#EF4444"
    };

    const styles = {
        page: {
            padding: "40px",
            background: theme.bg,
            minHeight: "100vh",
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
            color: theme.textMain,
            boxSizing: "border-box"
        },
        topBar: {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            marginBottom: "32px",
            borderBottom: `1px solid ${theme.border}`,
            paddingBottom: "24px"
        },
        brandTitle: {
            fontSize: "24px",
            fontWeight: "700",
            color: theme.darkAccent,
            margin: 0,
            letterSpacing: "-0.5px"
        },
        searchContainer: {
            position: "relative",
            width: "360px"
        },
        searchBar: {
            width: "100%",
            padding: "12px 16px 12px 40px",
            borderRadius: "10px",
            border: `1.5px solid ${theme.border}`,
            fontSize: "14px",
            background: theme.white,
            color: theme.textMain,
            outline: "none",
            transition: "all 0.2s ease-in-out",
            boxSizing: "border-box",
            boxShadow: "0 2px 4px rgba(0,0,0,0.01)"
        },
        tableWrapper: {
            background: theme.white,
            borderRadius: "14px",
            border: `1px solid ${theme.border}`,
            boxShadow: "0 4px 20px rgba(17, 45, 50, 0.03)",
            overflow: "hidden"
        },
        table: {
            width: "100%",
            borderCollapse: "collapse",
            textAlign: "left"
        },
        th: {
            padding: "16px 24px",
            background: "#F1F5F7",
            color: theme.darkAccent,
            fontSize: "12px",
            fontWeight: "700",
            textTransform: "uppercase",
            letterSpacing: "0.5px",
            borderBottom: `1px solid ${theme.border}`
        },
        tr: {
            transition: "background 0.2s ease",
            cursor: "pointer"
        },
        td: {
            padding: "18px 24px",
            borderBottom: `1px solid ${theme.border}`,
            fontSize: "14px",
            color: theme.textMain
        },
        badge: (status) => {
            let bg, color;
            if (status === "Pending" || status === "Under Review") { bg = "#FEF3C7"; color = "#D97706"; }
            else if (status === "Accepted" || status === "Final Decision") { bg = "#D1FAE5"; color = "#059669"; }
            else { bg = "#FEE2E2"; color = "#DC2626"; }
            return {
                padding: "6px 12px",
                borderRadius: "20px",
                color: color,
                backgroundColor: bg,
                fontSize: "12px",
                fontWeight: "600",
                display: "inline-block"
            };
        },
        viewBtn: {
            background: "none",
            border: "none",
            color: theme.primary,
            fontWeight: "600",
            cursor: "pointer",
            fontSize: "14px",
            display: "flex",
            alignItems: "center",
            gap: "6px",
            transition: "opacity 0.2s",
        },
        drawerOverlay: {
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(17, 45, 50, 0.4)",
            backdropFilter: "blur(4px)",
            display: "flex",
            justifyContent: "flex-end",
            zIndex: 1000
        },
        drawer: {
            width: "720px",
            height: "100%",
            background: theme.white,
            boxShadow: "-10px 0 40px rgba(0,0,0,0.15)",
            display: "flex",
            flexDirection: "column",
            overflowY: "auto",
            boxSizing: "border-box"
        },
        drawerHeader: {
            padding: "28px 32px",
            background: theme.darkAccent,
            color: theme.white,
            position: "relative",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
        },
        drawerClose: {
            background: "rgba(255,255,255,0.1)",
            border: "none",
            color: theme.white,
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            cursor: "pointer",
            fontSize: "18px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "background 0.2s"
        },
        sectionCard: {
            background: "#F9FAFB",
            borderRadius: "12px",
            padding: "24px",
            marginBottom: "24px",
            border: `1px solid ${theme.border}`
        },
        sectionHeading: {
            fontSize: "15px",
            fontWeight: "700",
            textTransform: "uppercase",
            letterSpacing: "0.5px",
            color: theme.primary,
            marginTop: 0,
            marginBottom: "18px",
            borderBottom: `2px solid ${theme.primaryLight}`,
            paddingBottom: "6px",
            display: "inline-block"
        },
        infoGrid: {
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "18px 24px"
        },
        infoBlock: {
            display: "flex",
            flexDirection: "column"
        },
        infoLabel: {
            fontSize: "12px",
            color: theme.textMuted,
            marginBottom: "4px",
            fontWeight: "500"
        },
        infoVal: {
            fontSize: "14px",
            color: theme.textMain,
            fontWeight: "600"
        },
        docRow: {
            background: theme.white,
            borderRadius: "8px",
            padding: "16px",
            marginBottom: "12px",
            border: `1px solid ${theme.border}`,
            boxShadow: "0 2px 4px rgba(0,0,0,0.01)"
        },
        docHeader: {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "12px"
        },
        docBadge: (status) => {
            let color = theme.warning;
            if (status === "Verified") color = theme.success;
            if (status === "Rejected") color = theme.danger;
            return {
                fontSize: "12px",
                fontWeight: "700",
                color: color,
                display: "flex",
                alignItems: "center",
                gap: "4px"
            };
        },
        previewBtn: {
            background: "#F1F5F9",
            border: "none",
            padding: "6px 12px",
            borderRadius: "6px",
            fontSize: "12px",
            fontWeight: "600",
            color: theme.darkAccent,
            cursor: "pointer",
            marginRight: "8px"
        },
        noteInput: {
            width: "100%",
            padding: "10px 12px",
            borderRadius: "6px",
            border: `1px solid ${theme.border}`,
            fontSize: "13px",
            fontFamily: "inherit",
            resize: "none",
            boxSizing: "border-box"
        },
        timelineContainer: {
            display: "flex",
            justifyContent: "space-between",
            position: "relative",
            margin: "24px 0 12px 0",
            padding: "0 10px"
        },
        timelineLine: {
            position: "absolute",
            top: "14px",
            left: "40px",
            right: "40px",
            height: "3px",
            background: theme.border,
            zIndex: 1
        },
        timelineLineActive: (step) => ({
            position: "absolute",
            top: "14px",
            left: "40px",
            width: `calc(${(step - 1) / 3 * 100}% - 20px)`,
            height: "3px",
            background: theme.success,
            zIndex: 2,
            transition: "width 0.3s ease"
        }),
        timelineNode: {
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            zIndex: 3,
            width: "120px",
            textAlign: "center"
        },
        timelineCircle: (isActive, isCompleted) => ({
            width: "30px",
            height: "30px",
            borderRadius: "50%",
            background: isCompleted ? theme.success : isActive ? theme.primary : theme.white,
            border: `2px solid ${isCompleted || isActive ? "transparent" : theme.border}`,
            color: isCompleted || isActive ? theme.white : theme.textMuted,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "12px",
            fontWeight: "700",
            marginBottom: "8px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.05)"
        }),
        actionFooter: {
            position: "sticky",
            bottom: 0,
            background: "#F1F5F7",
            padding: "24px 32px",
            borderTop: `1px solid ${theme.border}`,
            display: "flex",
            justifyContent: "space-between",
            gap: "12px"
        },
        btnPrimary: {
            background: theme.primary,
            color: theme.white,
            border: "none",
            padding: "12px 20px",
            borderRadius: "8px",
            fontWeight: "600",
            fontSize: "14px",
            cursor: "pointer",
            transition: "opacity 0.2s"
        },
        btnSuccess: {
            background: theme.success,
            color: theme.white,
            border: "none",
            padding: "12px 20px",
            borderRadius: "8px",
            fontWeight: "600",
            fontSize: "14px",
            cursor: "pointer"
        },
        btnDanger: {
            background: theme.danger,
            color: theme.white,
            border: "none",
            padding: "12px 20px",
            borderRadius: "8px",
            fontWeight: "600",
            fontSize: "14px",
            cursor: "pointer"
        },
        btnSecondary: {
            background: theme.darkAccent,
            color: theme.white,
            border: "none",
            padding: "12px 20px",
            borderRadius: "8px",
            fontWeight: "600",
            fontSize: "14px",
            cursor: "pointer"
        }
    };

    return (
        <div style={styles.page}>
            {/* SEARCH & INTERACTIVE BRAND HEADER CONTAINER */}
            <div style={styles.topBar}>
                <div>
                    <h1 style={styles.brandTitle}>Application Management</h1>
                </div>
                <div style={styles.searchContainer}>
                    <span style={{ position: "absolute", left: "14px", top: "12px", color: theme.textMuted }}>🔍</span>
                    <input
                        style={styles.searchBar}
                        placeholder="Search by candidate or ID..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </div>

            {/* MAIN APPLICATION CENTRAL REPOSITORY TABLE */}
            <div style={styles.tableWrapper}>
                <table style={styles.table}>
                    <thead>
                        <tr>
                            <th style={styles.th}>Application ID</th>
                            <th style={styles.th}>Student Name</th>
                            <th style={styles.th}>Program Applied</th>
                            <th style={styles.th}>Date Received</th>
                            <th style={styles.th}>System Status</th>
                            <th style={styles.th} style={{ textAlign: "right", paddingRight: "32px" }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.map((app) => (
                            <tr
                                key={app.id}
                                style={styles.tr}
                                onClick={() => setSelectedApp(app)}
                                onMouseEnter={(e) => e.currentTarget.style.background = "#F8FAFB"}
                                onMouseLeave={(e) => e.currentTarget.style.background = "none"}
                            >
                                <td style={styles.td} style={{ fontWeight: "700", color: theme.darkAccent, padding: "18px 24px" }}>{app.id}</td>
                                <td style={styles.td} style={{ fontWeight: "600" }}>{app.name}</td>
                                <td style={styles.td}>{app.program}</td>
                                <td style={styles.td}>{app.date}</td>
                                <td style={styles.td}>
                                    <span style={styles.badge(app.status)}>{app.status}</span>
                                </td>
                                <td style={styles.td} style={{ textAlign: "right", paddingRight: "32px" }}>
                                    <button style={styles.viewBtn}>
                                        <span>Review Profile</span> <span>➔</span>
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* FULL COMPREHENSIVE APPLICATION DRAWER VIEW LAYER */}
            {selectedApp && (
                <div style={styles.drawerOverlay} onClick={() => setSelectedApp(null)}>
                    <div style={styles.drawer} onClick={(e) => e.stopPropagation()}>

                        {/* DRAWER LAYER HEADER */}
                        <div style={styles.drawerHeader}>
                            <div>
                                <span style={{ fontSize: "11px", background: "rgba(255,255,255,0.15)", padding: "4px 8px", borderRadius: "4px", letterSpacing: "1px" }}>
                                    {selectedApp.id}
                                </span>
                                <h2 style={{ margin: "6px 0 0 0", fontSize: "22px", fontWeight: "700" }}>{selectedApp.name}</h2>
                                <p style={{ margin: "2px 0 0 0", fontSize: "13px", opacity: 0.8 }}>{selectedApp.program}</p>
                            </div>
                            <button style={styles.drawerClose} onClick={() => setSelectedApp(null)}>✕</button>
                        </div>

                        {/* DRAWER INTERNAL BODY CONTAINER */}
                        <div style={{ padding: "32px", flex: 1 }}>

                            {/* SECTION A: DETAILED CANDIDATE PERSONAL DOSSIER */}
                            <div style={styles.sectionCard}>
                                <h3 style={styles.sectionHeading}>A. Personal Specifications</h3>
                                <div style={styles.infoGrid}>
                                    <div style={styles.infoBlock}><span style={styles.infoLabel}>Full Legal Name</span><span style={styles.infoVal}>{selectedApp.name}</span></div>
                                    <div style={styles.infoBlock}><span style={styles.infoLabel}>Contact Email Address</span><span style={styles.infoVal}>{selectedApp.email}</span></div>
                                    <div style={styles.infoBlock}><span style={styles.infoLabel}>Primary Phone</span><span style={styles.infoVal}>{selectedApp.phone}</span></div>
                                    <div style={styles.infoBlock}><span style={styles.infoLabel}>Date of Birth</span><span style={styles.infoVal}>{selectedApp.dob}</span></div>
                                    <div style={styles.infoBlock}><span style={styles.infoLabel}>Gender Designation</span><span style={styles.infoVal}>{selectedApp.gender}</span></div>
                                    <div style={styles.infoBlock}><span style={styles.infoLabel}>Guardian / Parent Name</span><span style={styles.infoVal}>{selectedApp.parentName}</span></div>
                                    <div style={styles.infoBlock}><span style={styles.infoLabel}>Parent Emergency Contact</span><span style={styles.infoVal}>{selectedApp.parentContact}</span></div>
                                    <div style={styles.infoBlock}><span style={styles.infoLabel}>Permanent Mailing Address</span><span style={styles.infoVal}>{selectedApp.address}</span></div>
                                </div>
                            </div>

                            {/* SECTION B: DETAILED ACADEMIC HISTORY REGISTRY */}
                            <div style={styles.sectionCard}>
                                <h3 style={styles.sectionHeading}>B. Academic History Profile</h3>
                                <div style={styles.infoGrid}>
                                    <div style={styles.infoBlock}><span style={styles.infoLabel}>Target Degree Allocation</span><span style={styles.infoVal}>{selectedApp.program}</span></div>
                                    <div style={styles.infoBlock}><span style={styles.infoLabel}>Academic Department Branch</span><span style={styles.infoVal}>{selectedApp.department}</span></div>
                                    <div style={styles.infoBlock}><span style={styles.infoLabel}>Prior Attained Qualification</span><span style={styles.infoVal}>{selectedApp.qualification}</span></div>
                                    <div style={styles.infoBlock}><span style={styles.infoLabel}>Previous Educational Institution</span><span style={styles.infoVal}>{selectedApp.institution}</span></div>
                                    <div style={styles.infoBlock}><span style={styles.infoLabel}>Graduation/Passing Year</span><span style={styles.infoVal}>{selectedApp.passingYear}</span></div>
                                    <div style={styles.infoBlock}><span style={styles.infoLabel}>Earned Score Metrics</span><span style={styles.infoVal} style={{ color: theme.success, fontWeight: "700" }}>{selectedApp.score}</span></div>
                                </div>
                            </div>

                            {/* SECTION C: INTERACTIVE DOCUMENT AUDITING LAYER */}
                            <div style={styles.sectionCard}>
                                <h3 style={styles.sectionHeading}>C. Document Audit & Compliance Panel</h3>
                                {selectedApp.documents.map((doc) => (
                                    <div key={doc.id} style={styles.docRow}>
                                        <div style={styles.docHeader}>
                                            <span style={{ fontWeight: "600", fontSize: "14px", color: theme.darkAccent }}>{doc.name}</span>
                                            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                                                <span style={styles.docBadge(doc.status)}>
                                                    {doc.status === "Verified" ? "✓" : doc.status === "Pending" ? "⧗" : "✕"} {doc.status}
                                                </span>
                                                <div>
                                                    <button
                                                        style={{ ...styles.previewBtn, background: "#D1FAE5", color: "#069669" }}
                                                        onClick={() => handleUpdateDocStatus(selectedApp.id, doc.id, "Verified")}
                                                    >Approve</button>
                                                    <button
                                                        style={{ ...styles.previewBtn, background: "#FEE2E2", color: "#DC2626" }}
                                                        onClick={() => handleUpdateDocStatus(selectedApp.id, doc.id, "Rejected")}
                                                    >Reject</button>
                                                </div>
                                            </div>
                                        </div>
                                        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                                            <button style={styles.previewBtn} onClick={() => alert(`Simulating Secure CDN Download Link for: ${doc.preview}`)}>
                                                👁 View Attachment ({doc.preview})
                                            </button>
                                            <input
                                                style={styles.noteInput}
                                                placeholder="Add verification notes or rejection reasons..."
                                                value={documentNotes[doc.id] || ""}
                                                onChange={(e) => handleNoteChange(doc.id, e.target.value)}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* SECTION D: SYSTEM ADMISSIONS STATE TIMELINE METRIC */}
                            <div style={styles.sectionCard}>
                                <h3 style={styles.sectionHeading}>D. Lifecycle Tracking Timeline</h3>
                                <div style={styles.timelineContainer}>
                                    <div style={styles.timelineLine}></div>
                                    <div style={styles.timelineLineActive(selectedApp.timelineStep)}></div>

                                    {[
                                        { step: 1, label: "Submitted" },
                                        { step: 2, label: "Under Review" },
                                        { step: 3, label: "To Super Admin" },
                                        { step: 4, label: "Final Decision" }
                                    ].map((t) => {
                                        const isCompleted = selectedApp.timelineStep > t.step;
                                        const isActive = selectedApp.timelineStep === t.step;
                                        return (
                                            <div key={t.step} style={styles.timelineNode}>
                                                <div style={styles.timelineCircle(isActive, isCompleted)}>
                                                    {isCompleted ? "✓" : t.step}
                                                </div>
                                                <span style={{ fontSize: "12px", fontWeight: isActive || isCompleted ? "600" : "400", color: isActive ? theme.primary : theme.textMain }}>
                                                    {t.label}
                                                </span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        {/* SECTION E: DRAWER SYSTEM DECISION ACTION FOOTER */}
                        <div style={styles.actionFooter}>
                            <button
                                style={styles.btnSecondary}
                                onClick={() => handleUpdateAppStatus(selectedApp.id, "Forwarded to Super Admin", 3)}
                            >
                                📤 Forward to Super Admin
                            </button>
                            <div style={{ display: "flex", gap: "12px" }}>
                                <button
                                    style={styles.btnDanger}
                                    onClick={() => handleUpdateAppStatus(selectedApp.id, "Rejected", 4)}
                                >
                                    ✕ Decline Application
                                </button>
                                <button
                                    style={styles.btnSuccess}
                                    onClick={() => handleUpdateAppStatus(selectedApp.id, "Accepted", 4)}
                                >
                                    ✓ Issue Admission Offer
                                </button>
                            </div>
                        </div>

                    </div>
                </div>
            )}
        </div>
    );
};

export default ApplicationManagement;