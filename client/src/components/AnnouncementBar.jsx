import "../styles/announcement.css";

function AnnouncementBar() {

    const announcements = [
        "🎓 Career Counselling & University Admissions Now Open",
        "🌍 Explore Global Education Opportunities With Edu.ProvatSoft",
        "💼 Internship Opportunities Available For Eligible Students",
        "🎓 Scholarship Guidance For Partner Universities",
        "📅 Book A Free Consultation With Our Experts"
    ];

    return (
        <div className="announcement-bar">
            <div className="announcement-track">
                {[...announcements, ...announcements].map((item, index) => (
                    <span key={index} className="announcement-item">
                        {item}
                    </span>
                ))}
            </div>
        </div>
    );
}

export default AnnouncementBar;