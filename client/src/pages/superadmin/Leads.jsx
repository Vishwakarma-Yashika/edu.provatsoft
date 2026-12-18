import React, { useState } from "react";

export default function LeadsDashboard() {
    // --- BACKEND-READY INITIAL DATA STATES (Streamlined to Pending / Connected) ---
    const [leadsData, setLeadsData] = useState([
        { id: 1, name: "Johnathan Smith", email: "j.smith@univ-tech.edu", phone: "+1 (555) 012-3456", date: "Oct 24, 2025", status: "Pending", initials: "JS" },
        { id: 2, name: "Ayesha Rahman", email: "ayesha.r@provatsoft.com", phone: "+880 1711-002233", date: "Oct 23, 2025", status: "Connected", initials: "AR" },
        { id: 3, name: "Michael Chen", email: "m.chen@globalstudy.org", phone: "+44 20 7946 0958", date: "Oct 22, 2025", status: "Connected", initials: "MC" },
        { id: 4, name: "Sophia Müller", email: "sophia.m@berlin-inst.de", phone: "+49 30 123456", date: "Oct 22, 2025", status: "Pending", initials: "SM" },
        { id: 5, name: "Elena Rodriguez", email: "e.rodriguez@madrid-edu.es", phone: "+34 91 123 4567", date: "Oct 21, 2025", status: "Connected", initials: "ER" },
        { id: 6, name: "Liam O'Connor", email: "liam.oc@dublin-uni.ie", phone: "+353 1 234 5678", date: "Oct 21, 2025", status: "Pending", initials: "LO" }
    ]);

    const [searchQuery, setSearchQuery] = useState("");
    const [activePage, setActivePage] = useState(1);

    // Calculated metrics
    const totals = leadsData.length;
    const pendingCount = leadsData.filter(item => item.status === "Pending").length;
    const connectedCount = leadsData.filter(item => item.status === "Connected").length;

    // State mutator for inline updating
    const handleStatusChange = (id, newStatus) => {
        setLeadsData(prevLeads =>
            prevLeads.map(lead => lead.id === id ? { ...lead, status: newStatus } : lead)
        );
    };

    const filteredLeads = leadsData.filter(lead =>
        lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lead.email.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // Two-State Color Matrix
    const getBadgeStyle = (status) => {
        let baseStyle = {
            padding: "6px 12px",
            borderRadius: "20px",
            fontSize: "12px",
            fontWeight: "600",
            display: "inline-block",
            textAlign: "center",
            minWidth: "90px"
        };

        if (status === "Pending") {
            return { ...baseStyle, backgroundColor: "#FFF4E6", color: "#4F4A41" }; // Warm Accent Muted Gold
        } else {
            return { ...baseStyle, backgroundColor: "#112D32", color: "#ffffff" }; // Clean Premium Dark Teal
        }
    };

    return (
        <div style={styles.container}>
            {/* TOP TITLE META HEADER */}
            <div style={styles.header}>
                <h1 style={styles.title}>Leads</h1>
                <p style={styles.subtitle}>All collected user inquiries and contact requests from the global portal.</p>
            </div>

            {/* TWO-STATUS KPI METRIC CARDS ROW */}
            <div style={styles.kpiRow}>
                <div style={styles.kpiCard}>
                    <div>
                        <div style={styles.kpiLabel}>Total Leads</div>
                        <div style={styles.kpiValue}>{totals}</div>
                    </div>
                    <div style={{ ...styles.kpiIconWrapper, backgroundColor: "#F0F3F3" }}>👥</div>
                </div>

                <div style={styles.kpiCard}>
                    <div>
                        <div style={styles.kpiLabel}>Pending Leads</div>
                        <div style={styles.kpiValue}>{pendingCount}</div>
                    </div>
                    <div style={{ ...styles.kpiIconWrapper, backgroundColor: "#FFF4E6" }}>⏳</div>
                </div>

                <div style={styles.kpiCard}>
                    <div>
                        <div style={styles.kpiLabel}>Connected Leads</div>
                        <div style={styles.kpiValue}>{connectedCount}</div>
                    </div>
                    <div style={{ ...styles.kpiIconWrapper, backgroundColor: "#E6F4F1" }}>🤝</div>
                </div>
            </div>

            {/* DATA CONTAINER AREA */}
            <div style={styles.tablePanel}>
                <div style={styles.panelHeaderActions}>
                    <h2 style={styles.panelTitle}>Recent Leads Inquiry</h2>
                    <div style={styles.searchBoxWrapper}>
                        <span style={styles.searchIcon}>🔍</span>
                        <input
                            type="text"
                            placeholder="Search inquiries..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            style={styles.searchInput}
                        />
                    </div>
                </div>

                {/* THE ENTRY TABLE ELEMENT */}
                <div style={{ overflowX: "auto" }}>
                    <table style={styles.table}>
                        <thead>
                            <tr style={styles.theadRow}>
                                <th style={styles.th}>Name</th>
                                <th style={styles.th}>Email</th>
                                <th style={styles.th}>Phone</th>
                                <th style={styles.th}>Date Submitted</th>
                                <th style={styles.th}>Status</th>
                                <th style={{ ...styles.th, textAlign: "center" }}>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredLeads.map((lead) => (
                                <tr key={lead.id} style={styles.tbodyRow}>
                                    <td style={styles.td}>
                                        <div style={styles.avatarFlex}>
                                            <div style={styles.avatarCircle}>{lead.initials}</div>
                                            <span style={styles.leadNameText}>{lead.name}</span>
                                        </div>
                                    </td>
                                    <td style={{ ...styles.td, color: "#4F4A41" }}>{lead.email}</td>
                                    <td style={{ ...styles.td, color: "#4F4A41" }}>{lead.phone}</td>
                                    <td style={{ ...styles.td, color: "#a0a5a5" }}>{lead.date}</td>
                                    <td style={styles.td}>
                                        <span style={getBadgeStyle(lead.status)}>{lead.status}</span>
                                    </td>
                                    {/* Action Toggle Selection Dropdown */}
                                    <td style={{ ...styles.td, textAlign: "center" }}>
                                        <select
                                            value={lead.status}
                                            onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                                            style={styles.statusDropdown}
                                        >
                                            <option value="Pending">Pending</option>
                                            <option value="Connected">Connected</option>
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* FOOTER PAGINATION BLOCKS */}
                <div style={styles.paginationRow}>
                    <div style={styles.paginationText}>
                        Showing {filteredLeads.length} of {leadsData.length} results
                    </div>
                    <div style={styles.btnGroup}>
                        <button style={styles.navPageBtn} disabled>‹</button>
                        <button
                            style={{ ...styles.pageNumberBtn, ...(activePage === 1 ? styles.activePageNumber : {}) }}
                            onClick={() => setActivePage(1)}
                        >
                            1
                        </button>
                        <button
                            style={{ ...styles.pageNumberBtn, ...(activePage === 2 ? styles.activePageNumber : {}) }}
                            onClick={() => setActivePage(2)}
                        >
                            2
                        </button>
                        <button style={styles.navPageBtn}>›</button>
                    </div>
                </div>
            </div>
        </div>
    );
}

// --- INLINE CSS DEFINITIONS ---
const styles = {
    container: {
        padding: "24px",
        background: "#f7f9f9",
        minHeight: "100%",
        fontFamily: "'Inter', sans-serif"
    },
    header: {
        marginBottom: "24px"
    },
    title: {
        fontSize: "24px",
        fontWeight: "700",
        color: "#112D32",
        margin: "0 0 6px 0"
    },
    subtitle: {
        fontSize: "14px",
        color: "#4F4A41",
        margin: 0
    },
    kpiRow: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "20px",
        marginBottom: "32px"
    },
    kpiCard: {
        background: "#ffffff",
        padding: "24px",
        borderRadius: "12px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.02)",
        border: "1px solid #eef2f2",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
    },
    kpiLabel: {
        fontSize: "14px",
        color: "#4F4A41",
        fontWeight: "500",
        marginBottom: "6px"
    },
    kpiValue: {
        fontSize: "26px",
        fontWeight: "700",
        color: "#112D32"
    },
    kpiIconWrapper: {
        width: "44px",
        height: "44px",
        borderRadius: "8px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "18px"
    },
    tablePanel: {
        background: "#ffffff",
        borderRadius: "14px",
        border: "1px solid #eef2f2",
        boxShadow: "0 1px 4px rgba(0,0,0,0.01)"
    },
    panelHeaderActions: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "24px",
        borderBottom: "1px solid #eef2f2"
    },
    panelTitle: {
        fontSize: "16px",
        fontWeight: "700",
        color: "#112D32",
        margin: 0
    },
    searchBoxWrapper: {
        position: "relative",
        display: "flex",
        alignItems: "center"
    },
    searchIcon: {
        position: "absolute",
        left: "12px",
        color: "#a0a5a5",
        fontSize: "14px"
    },
    searchInput: {
        padding: "8px 12px 8px 36px",
        borderRadius: "8px",
        border: "1px solid #eef2f2",
        fontSize: "13px",
        width: "240px",
        outline: "none",
        color: "#112D32"
    },
    table: {
        width: "100%",
        borderCollapse: "collapse",
        textAlign: "left"
    },
    theadRow: {
        background: "#f8fafb",
        borderBottom: "1px solid #eef2f2"
    },
    th: {
        padding: "14px 20px",
        fontSize: "12px",
        fontWeight: "600",
        color: "#112D32",
        textTransform: "uppercase",
        letterSpacing: "0.5px"
    },
    tbodyRow: {
        borderBottom: "1px solid #f8fafb",
        transition: "background 0.2s"
    },
    td: {
        padding: "16px 20px",
        fontSize: "13.5px",
        verticalAlign: "middle",
        color: "#112D32"
    },
    avatarFlex: {
        display: "flex",
        alignItems: "center",
        gap: "12px"
    },
    avatarCircle: {
        width: "32px",
        height: "32px",
        borderRadius: "50%",
        backgroundColor: "rgba(136, 189, 188, 0.15)",
        color: "#254E58",
        fontSize: "11px",
        fontWeight: "700",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        border: "1px solid #88BDBC"
    },
    leadNameText: {
        fontWeight: "600",
        color: "#112D32"
    },
    statusDropdown: {
        padding: "6px 10px",
        borderRadius: "6px",
        border: "1px solid #eef2f2",
        background: "#ffffff",
        fontSize: "12px",
        fontWeight: "500",
        color: "#254E58",
        cursor: "pointer",
        outline: "none"
    },
    paginationRow: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 24px",
        borderTop: "1px solid #eef2f2"
    },
    paginationText: {
        fontSize: "13px",
        color: "#4F4A41"
    },
    btnGroup: {
        display: "flex",
        alignItems: "center",
        gap: "4px"
    },
    navPageBtn: {
        padding: "5px 10px",
        border: "1px solid #eef2f2",
        background: "#ffffff",
        color: "#4F4A41",
        borderRadius: "6px",
        cursor: "pointer",
        fontSize: "14px"
    },
    pageNumberBtn: {
        width: "32px",
        height: "32px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        border: "1px solid #eef2f2",
        background: "#ffffff",
        color: "#112D32",
        borderRadius: "6px",
        fontSize: "13px",
        fontWeight: "600",
        cursor: "pointer"
    },
    activePageNumber: {
        background: "#254E58",
        color: "#ffffff",
        borderColor: "#254E58"
    }
};