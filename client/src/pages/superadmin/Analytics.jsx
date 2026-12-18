import React from 'react';

export default function AnalyticsOverview() {
    // --- MOCK DATA FROM THE DESIGN image_5b6870.png ---
    const countryInsights = [
        { country: 'India', count: 42 },
        { country: 'Nepal', count: 8 },
        { country: 'UAE', count: 5 },
        { country: 'Sri Lanka', count: 6 },
        { country: 'Bangladesh', count: 4 },
    ];

    const universityInterest = [
        { name: 'Sharda University', value: 18, max: 24 },
        { name: 'Chandigarh University', value: 14, max: 24 },
        { name: 'NIU', value: 11, max: 24 },
        { name: 'Amity University', value: 9, max: 24 },
        { name: 'Brainware University', value: 7, max: 24 },
    ];

    const weeklyTrend = [
        { day: 'Mon', height: '35%' },
        { day: 'Tue', height: '60%' },
        { day: 'Wed', height: '48%' },
        { day: 'Thu', height: '85%' },
        { day: 'Fri', height: '72%' },
        { day: 'Sat', height: '42%' },
        { day: 'Sun', height: '22%' },
    ];

    return (
        <div style={styles.dashboardContainer}>

            {/* HEADER SECTION */}
            <header style={styles.headerSection}>
                <h1 style={styles.mainTitle}>Analytics Overview</h1>
                <p style={styles.subTitle}>Real-time insights across your global university network.</p>
            </header>

            {/* COUNTRY INSIGHTS SECTION */}
            <section style={styles.sectionWrapper}>
                <div style={styles.sectionHeaderRow}>
                    <h2 style={styles.sectionTitle}>Country Insights</h2>
                    <a href="#view-all" style={styles.viewAllLink}>View All Regions</a>
                </div>

                <div style={styles.countryGrid}>
                    {countryInsights.map((item, index) => (
                        <div key={index} style={styles.countryCard}>
                            <div style={styles.badgeWrapper}>
                                {/* Clean Corner Notch Detail styled from image_5b6870.png */}
                                <div style={styles.badgeNotch} />
                                <span style={styles.badgeNumber}>{item.count}</span>
                            </div>
                            <span style={styles.countryName}>{item.country}</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* LOWER DATA MATRIX VISUALIZATIONS */}
            <div style={styles.mainLayoutGrid}>

                {/* LEFT COLUMN: UNIVERSITY INTEREST LIST */}
                <div style={styles.whiteCardPanel}>
                    <h3 style={styles.panelTitle}>University Interest</h3>
                    <div style={styles.uniListContainer}>
                        {universityInterest.map((uni, idx) => (
                            <div key={idx} style={styles.uniRowCard}>
                                <div style={styles.uniTextFlex}>
                                    <span style={styles.uniName}>{uni.name}</span>
                                    <span style={styles.uniValue}>{uni.value}</span>
                                </div>
                                {/* Custom Nested Progress Trackers */}
                                <div style={styles.progressTrackBg}>
                                    <div
                                        style={{
                                            ...styles.progressFillActive,
                                            width: `${(uni.value / uni.max) * 100}%`
                                        }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* RIGHT COLUMN: WEEKLY APPLICATION TREND CHART & SUMMARY HIGHLIGHTS */}
                <div style={styles.rightColumnGroup}>

                    {/* THE WEEKLY CHART WINDOW */}
                    <div style={styles.whiteCardPanel}>
                        <div style={styles.chartHeaderFlex}>
                            <div>
                                <h3 style={styles.panelTitleTextOnly}>Weekly Application Trend</h3>
                                <p style={styles.chartSubText}>Daily volume across all institutions</p>
                            </div>
                            <div style={styles.legendBadge}>
                                <span style={styles.legendDot} /> Current Week
                            </div>
                        </div>

                        {/* BAR CONTAINER WINDOW */}
                        <div style={styles.chartVisualWindow}>
                            <div style={styles.barsContainer}>
                                {weeklyTrend.map((bar, idx) => (
                                    <div key={idx} style={styles.barColumnFlex}>
                                        <div style={styles.barGraphTrack}>
                                            <div style={{ ...styles.barGraphFill, height: bar.height }} />
                                        </div>
                                        <span style={styles.barDayLabel}>{bar.day}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* BOTTOM SUMMARY QUICK INSIGHTS BAR */}
                    <div style={styles.summaryBarCard}>
                        <div style={styles.summaryLeftItem}>
                            <div style={styles.iconContainerBox}>
                                {/* SVG Mocking Sparkle Icon Graphic */}
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" fill="#FFFFFF" />
                                    <circle cx="6" cy="6" r="1.5" fill="#FFFFFF" />
                                </svg>
                            </div>
                            <div>
                                <div style={styles.summaryLabel}>TOP REGION</div>
                                <div style={styles.summaryValueDark}>India (42)</div>
                            </div>
                        </div>

                        <div style={styles.summaryMiddleItem}>
                            <div style={styles.summaryLabel}>TOP CHOICE</div>
                            <div style={styles.summaryValueDark}>Sharda Uni</div>
                        </div>

                        <div style={styles.summaryRightItem}>
                            <div style={styles.summaryLabel}>PROJECTED GROWTH</div>
                            <div style={styles.summaryValueTrend}>~ +12.4%</div>
                        </div>
                    </div>

                </div>

            </div>
        </div>
    );
}

/* ================= PRECISE STYLING COMPLIANT WITH DESIGN GRAPHIC ================= */
const styles = {
    dashboardContainer: {
        backgroundColor: '#F6F8F9',
        minHeight: '100vh',
        padding: '48px 56px',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
        color: '#334155',
    },
    headerSection: {
        marginBottom: '40px',
    },
    mainTitle: {
        fontSize: '34px',
        fontWeight: '700',
        color: '#2A5265',
        margin: '0 0 8px 0',
        letterSpacing: '-0.5px',
    },
    subTitle: {
        fontSize: '15px',
        color: '#82929B',
        margin: 0,
    },
    sectionWrapper: {
        marginBottom: '32px',
    },
    sectionHeaderRow: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px',
    },
    sectionTitle: {
        fontSize: '18px',
        fontWeight: '600',
        color: '#3C6478',
        margin: 0,
    },
    viewAllLink: {
        fontSize: '12px',
        fontWeight: '600',
        color: '#4B778D',
        textDecoration: 'none',
    },
    countryGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(5, 1fr)',
        gap: '20px',
    },
    countryCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: '16px',
        padding: '24px 16px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0px 2px 8px rgba(148, 163, 184, 0.03)',
        border: '1px solid #EBF0F3',
    },
    badgeWrapper: {
        position: 'relative',
        width: '54px',
        height: '54px',
        borderRadius: '12px',
        border: '1.5px solid #A4C1CD',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '14px',
        backgroundColor: '#FFFFFF',
        overflow: 'hidden',
    },
    badgeNotch: {
        position: 'absolute',
        top: 0,
        right: 0,
        width: '0',
        height: '0',
        borderStyle: 'solid',
        borderWidth: '0 14px 14px 0',
        borderColor: `transparent #7DA4B3 transparent transparent`,
    },
    badgeNumber: {
        fontSize: '18px',
        fontWeight: '700',
        color: '#2A5265',
    },
    countryName: {
        fontSize: '13px',
        fontWeight: '500',
        color: '#718590',
    },
    mainLayoutGrid: {
        display: 'grid',
        gridTemplateColumns: '320px 1fr',
        gap: '24px',
        alignItems: 'start',
    },
    whiteCardPanel: {
        backgroundColor: '#FFFFFF',
        borderRadius: '18px',
        padding: '28px',
        border: '1px solid #EBF0F3',
        boxShadow: '0px 2px 12px rgba(148, 163, 184, 0.03)',
    },
    panelTitle: {
        fontSize: '18px',
        fontWeight: '600',
        color: '#415D6C',
        margin: '0 0 24px 0',
    },
    panelTitleTextOnly: {
        fontSize: '17px',
        fontWeight: '600',
        color: '#345060',
        margin: '0 0 4px 0',
    },
    uniListContainer: {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
    },
    uniRowCard: {
        backgroundColor: '#F3F6F9',
        borderRadius: '12px',
        padding: '12px 16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
    },
    uniTextFlex: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    uniName: {
        fontSize: '12px',
        fontWeight: '600',
        color: '#557283',
    },
    uniValue: {
        fontSize: '13px',
        fontWeight: '700',
        color: '#2A5265',
    },
    progressTrackBg: {
        width: '100%',
        height: '6px',
        backgroundColor: '#E2E8F0',
        borderRadius: '4px',
        overflow: 'hidden',
    },
    progressFillActive: {
        height: '100%',
        backgroundColor: '#355D68',
        borderRadius: '4px',
    },
    rightColumnGroup: {
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
    },
    chartHeaderFlex: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: '24px',
    },
    chartSubText: {
        fontSize: '12px',
        color: '#90A1AC',
        margin: 0,
    },
    legendBadge: {
        backgroundColor: '#EBF1F4',
        padding: '6px 12px',
        borderRadius: '20px',
        fontSize: '11px',
        fontWeight: '600',
        color: '#59798A',
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
    },
    legendDot: {
        width: '6px',
        height: '6px',
        backgroundColor: '#59798A',
        borderRadius: '50%',
    },
    chartVisualWindow: {
        height: '190px',
        display: 'flex',
        alignItems: 'flex-end',
        paddingBottom: '8px',
    },
    barsContainer: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        width: '100%',
        height: '100%',
    },
    barColumnFlex: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        flex: 1,
    },
    barGraphTrack: {
        height: '150px',
        width: '74px',
        display: 'flex',
        alignItems: 'flex-end',
        backgroundColor: 'transparent',
    },
    barGraphFill: {
        width: '100%',
        backgroundColor: '#DBE3E6',
        borderRadius: '4px 4px 0 0',
    },
    barDayLabel: {
        fontSize: '11px',
        fontWeight: '600',
        color: '#7C8F9A',
        marginTop: '12px',
    },
    summaryBarCard: {
        backgroundColor: '#EDF2F4',
        borderRadius: '16px',
        padding: '20px 32px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        border: '1px solid #E1E8EC',
    },
    summaryLeftItem: {
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
    },
    iconContainerBox: {
        backgroundColor: '#355D68',
        width: '42px',
        height: '42px',
        borderRadius: '10px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    summaryMiddleItem: {
        textAlign: 'left',
    },
    summaryRightItem: {
        textAlign: 'left',
    },
    summaryLabel: {
        fontSize: '10px',
        fontWeight: '700',
        color: '#8A9CA7',
        letterSpacing: '0.5px',
        marginBottom: '2px',
    },
    summaryValueDark: {
        fontSize: '16px',
        fontWeight: '700',
        color: '#3A5766',
    },
    summaryValueTrend: {
        fontSize: '16px',
        fontWeight: '700',
        color: '#406070',
    },
};