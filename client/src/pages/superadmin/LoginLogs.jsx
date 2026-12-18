import React, { useState } from "react";

export default function AccessHistory() {
    // --- STATIC SAMPLE DATA EXTRACTED DIRECTLY FROM image_689e42.jpg ---
    const [logs, setLogs] = useState([
        {
            id: 1,
            email: "j.anderson@provatsoft.com",
            uid: "9822-441-20",
            role: "SUPER ADMIN",
            loginTime: "2023-11-24 08:32:11",
            logoutTime: "—",
            status: "Active Session",
            isStudent: false
        },
        {
            id: 2,
            email: "m.rahim@provatsoft.com",
            uid: "1102-773-04",
            role: "ADMIN",
            loginTime: "2023-11-24 07:15:02",
            logoutTime: "2023-11-24 16:44:59",
            status: "Logged Out",
            isStudent: false
        },
        {
            id: 3,
            email: "s.tanvir@provatsoft.com",
            uid: "5592-120-11",
            role: "ADMIN",
            loginTime: "2023-11-23 23:59:12",
            logoutTime: "Session Timeout",
            status: "Incomplete",
            isStudent: false
        },
        {
            id: 4,
            email: "system.root@provatsoft.com",
            uid: "0001-001-01",
            role: "SUPER ADMIN",
            loginTime: "2023-11-23 09:00:00",
            logoutTime: "2023-11-23 18:00:00",
            status: "Logged Out",
            isStudent: false
        },
        {
            id: 5,
            email: "l.watson@provatsoft.com",
            uid: "2284-991-66",
            role: "ADMIN",
            loginTime: "2023-11-23 08:45:33",
            logoutTime: "—",
            status: "Active Session",
            isStudent: false
        },
        {
            id: 6,
            email: "k.smith@provatsoft.com",
            uid: "3341-882-12",
            role: "UNIVERSITY ADMIN",
            loginTime: "2023-11-23 08:10:45",
            logoutTime: "2023-11-23 17:30:00",
            status: "Logged Out",
            isStudent: false
        },
        {
            id: 7,
            email: "a.lee@student.provatsoft.com",
            uid: "7721-004-55",
            role: "STUDENT",
            loginTime: "2023-11-23 09:15:22",
            logoutTime: "—",
            status: "Active Session",
            isStudent: true
        }
    ]);

    const [searchQuery, setSearchQuery] = useState("");
    const [selectedStatus, setSelectedStatus] = useState("All Status");

    // --- DESIGN SYSTEM ROLE BADGES MAP ---
    const getRoleBadgeStyle = (role) => {
        const baseBadge = {
            padding: "4px 8px",
            borderRadius: "4px",
            fontSize: "10px",
            fontWeight: "800",
            display: "inline-block",
            letterSpacing: "0.2px"
        };

        switch (role) {
            case "SUPER ADMIN":
                return { ...baseBadge, backgroundColor: "#2E4E53", color: "#FFFFFF" };
            case "ADMIN":
                return { ...baseBadge, backgroundColor: "#85B3B1", color: "#FFFFFF" };
            case "UNIVERSITY ADMIN":
                return { ...baseBadge, backgroundColor: "#D4EBF2", color: "#1D5265" };
            case "STUDENT":
                return { ...baseBadge, backgroundColor: "#E5E7EB", color: "#4B5563" };
            default:
                return baseBadge;
        }
    };

    // --- DESIGN SYSTEM STATUS COLOR MAP ---
    const getStatusStyle = (status) => {
        switch (status) {
            case "Active Session":
                return { color: "#22C55E", labelColor: "#16A34A" }; // Green
            case "Logged Out":
                return { color: "#EF4444", labelColor: "#DC2626" }; // Red
            case "Incomplete":
                return { color: "#EAB308", labelColor: "#CA8A04" }; // Yellow
            default:
                return { color: "#9CA3AF", labelColor: "#4B5563" };
        }
    };

    // --- FILTER ENGINE ---
    const filteredLogs = logs.filter(log => {
        const matchesSearch = log.email.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = selectedStatus === "All Status" || log.status === selectedStatus;
        return matchesSearch && matchesStatus;
    });

    return (
        <div style={styles.container}>
            {/* SCREEN HEADER WITH THE DISTINCT TEAL LEFT BORDER */}
            <div style={styles.headerBlock}>
                <h1 style={styles.headerTitle}>ACCESS HISTORY</h1>
            </div>

            {/* FILTER TOOLBAR UTILITIES */}
            <div style={styles.filterBar}>
                <div style={styles.searchContainer}>
                    <span style={styles.searchIcon}>🔍</span>
                    <input
                        type="text"
                        placeholder="Search by email..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        style={styles.searchInput}
                    />
                </div>

                <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    style={styles.statusDropdown}
                >
                    <option value="All Status">All Status</option>
                    <option value="Active Session">Active Session</option>
                    <option value="Logged Out">Logged Out</option>
                    <option value="Incomplete">Incomplete</option>
                </select>
            </div>

            {/* MAIN WHITE CARD DISPLAY */}
            <div style={styles.tablePanel}>
                <div style={{ overflowX: "auto" }}>
                    <table style={styles.table}>
                        <thead>
                            <tr style={styles.theadRow}>
                                <th style={{ ...styles.th, width: "32%" }}>Admin Identifier</th>
                                <th style={{ ...styles.th, width: "15%" }}>Role</th>
                                <th style={{ ...styles.th, width: "20%" }}>Login Time</th>
                                <th style={{ ...styles.th, width: "20%" }}>Logout Time</th>
                                <th style={{ ...styles.th, width: "13%" }}>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredLogs.map((log) => {
                                const statusColors = getStatusStyle(log.status);
                                return (
                                    <tr key={log.id} style={styles.tbodyRow}>
                                        {/* Identifier block with conditional Icon */}
                                        <td style={styles.td}>
                                            <div style={styles.identityWrapper}>
                                                <div style={styles.avatarCircle}>
                                                    <span style={{ fontSize: "12px" }}>{log.isStudent ? "🎓" : "👤"}</span>
                                                </div>
                                                <div>
                                                    <div style={styles.emailText}>{log.email}</div>
                                                    <div style={styles.uidText}>UID: {log.uid}</div>
                                                </div>
                                            </div>
                                        </td>

                                        {/* User Role Badge Component */}
                                        <td style={styles.td}>
                                            <span style={getRoleBadgeStyle(log.role)}>{log.role}</span>
                                        </td>

                                        {/* Monospace Log Timestamps */}
                                        <td style={{ ...styles.td, ...styles.monoText }}>{log.loginTime}</td>
                                        <td style={{ ...styles.td, ...styles.monoText, color: log.logoutTime === "Session Timeout" ? "#9CA3AF" : "#596565" }}>
                                            {log.logoutTime}
                                        </td>

                                        {/* Status Component with matching Dot */}
                                        <td style={styles.td}>
                                            <div style={styles.statusFlex}>
                                                <span style={{ ...styles.statusDot, backgroundColor: statusColors.color }} />
                                                <span style={{ fontSize: "13px", fontWeight: "600", color: statusColors.labelColor }}>
                                                    {log.status}
                                                </span>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                {/* BOTTOM ENTRIES CONTROL PANEL BAR */}
                <div style={styles.paginationRow}>
                    <div style={styles.paginationText}>
                        Showing <strong style={{ color: "#2E4E53" }}>1-{filteredLogs.length}</strong> of <strong style={{ color: "#2E4E53" }}>128</strong> entries
                    </div>
                    <div style={styles.btnGroup}>
                        <button style={styles.navPageBtn} disabled>‹</button>
                        <button style={styles.navPageBtn}>›</button>
                    </div>
                </div>
            </div>
        </div>
    );
}

// --- SYSTEM INLINE STYLING ARCHITECTURE ---
const styles = {
    container: {
        padding: "44px 40px",
        background: "#F5F8FA",
        minHeight: "100vh",
        fontFamily: "'Inter', system-ui, -apple-system, sans-serif"
    },
    headerBlock: {
        borderLeft: "4px solid #2E4E53",
        paddingLeft: "16px",
        marginBottom: "32px"
    },
    headerTitle: {
        fontSize: "32px",
        fontWeight: "800",
        color: "#2E4E53",
        margin: 0,
        letterSpacing: "-0.5px"
    },
    filterBar: {
        display: "flex",
        alignItems: "center",
        gap: "14px",
        marginBottom: "24px"
    },
    searchContainer: {
        position: "relative",
        display: "flex",
        alignItems: "center"
    },
    searchIcon: {
        position: "absolute",
        left: "14px",
        fontSize: "13px",
        color: "#9CA3AF"
    },
    searchInput: {
        padding: "10px 16px 10px 38px",
        borderRadius: "8px",
        border: "1px solid #DCE4E6",
        background: "#FFFFFF",
        fontSize: "13px",
        width: "240px",
        outline: "none",
        color: "#2E4E53"
    },
    statusDropdown: {
        padding: "10px 16px",
        borderRadius: "8px",
        border: "1px solid #DCE4E6",
        background: "#FFFFFF",
        fontSize: "13px",
        color: "#2E4E53",
        outline: "none",
        cursor: "pointer",
        minWidth: "150px"
    },
    tablePanel: {
        background: "#FFFFFF",
        borderRadius: "12px",
        border: "1px solid #E6EEF0",
        boxShadow: "0 4px 20px rgba(46, 78, 83, 0.015)",
        overflow: "hidden"
    },
    table: {
        width: "100%",
        borderCollapse: "collapse",
        textAlign: "left"
    },
    theadRow: {
        background: "#EFF2F6"
    },
    th: {
        padding: "16px 24px",
        fontSize: "12px",
        fontWeight: "700",
        color: "#596565",
        letterSpacing: "0.2px"
    },
    tbodyRow: {
        borderBottom: "1px solid #F1F5F7"
    },
    td: {
        padding: "18px 24px",
        verticalAlign: "middle"
    },
    identityWrapper: {
        display: "flex",
        alignItems: "center",
        gap: "14px"
    },
    avatarCircle: {
        width: "32px",
        height: "32px",
        borderRadius: "50%",
        backgroundColor: "#EFF5F6",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#596565",
        border: "1px solid #E1EBEF"
    },
    emailText: {
        fontSize: "13.5px",
        fontWeight: "600",
        color: "#1E293B",
        marginBottom: "2px"
    },
    uidText: {
        fontSize: "11px",
        color: "#94A3B8",
        fontFamily: "monospace"
    },
    monoText: {
        fontFamily: "'Courier New', Courier, monospace",
        fontSize: "13px",
        fontWeight: "600",
        color: "#475569"
    },
    statusFlex: {
        display: "flex",
        alignItems: "center",
        gap: "8px"
    },
    statusDot: {
        width: "6px",
        height: "6px",
        borderRadius: "50%",
        display: "inline-block"
    },
    paginationRow: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "18px 24px",
        backgroundColor: "#EFF2F6",
        borderTop: "1px solid #E6EEF0"
    },
    paginationText: {
        fontSize: "13px",
        color: "#64748B"
    },
    btnGroup: {
        display: "flex",
        gap: "6px"
    },
    navPageBtn: {
        width: "28px",
        height: "28px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        border: "1px solid #DCE4E6",
        background: "#FFFFFF",
        borderRadius: "4px",
        cursor: "pointer",
        fontSize: "14px",
        color: "#64748B"
    }
};