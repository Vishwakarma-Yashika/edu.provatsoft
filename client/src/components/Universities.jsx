import "../styles/universities.css";
import { Link } from "react-router-dom";

function Universities() {

    const universities = [
        {
            id: 1,
            name: "Delhi Global University",
            location: "New Delhi, India",
            course: "B.Tech Computer Science",
            fees: "₹1.8L / year",
            rating: "4.7"
        },

        {
            id: 2,
            name: "Kerala Institute of Technology",
            location: "Kerala, India",
            course: "MBA Business Analytics",
            fees: "₹2.2L / year",
            rating: "4.5"
        },

        {
            id: 3,
            name: "Bangalore Innovation University",
            location: "Bangalore, India",
            course: "AI & Data Science",
            fees: "₹2.5L / year",
            rating: "4.8"
        },

        {
            id: 4,
            name: "Mumbai School of Design",
            location: "Mumbai, India",
            course: "UI/UX Design",
            fees: "₹1.4L / year",
            rating: "4.6"
        }
    ];

    return (

        <section className="universities-section">

            <div className="universities-heading">

                <h2>Explore Universities & Courses</h2>

                <p>
                    Discover top universities, compare courses,
                    and apply through one centralized platform.
                </p>

            </div>

            <div className="universities-grid">

                {universities.map((uni) => (

                    <div className="university-card" key={uni.id}>

                        <div className="university-top">

                            <div className="university-logo">
                                🎓
                            </div>

                            <div>
                                <h3>{uni.name}</h3>
                                <p>{uni.location}</p>
                            </div>

                        </div>

                        <div className="university-details">

                            <div className="detail-box">
                                <span>Course</span>
                                <h4>{uni.course}</h4>
                            </div>

                            <div className="detail-box">
                                <span>Fees</span>
                                <h4>{uni.fees}</h4>
                            </div>

                            <div className="detail-box">
                                <span>Rating</span>
                                <h4>{uni.rating} ⭐</h4>
                            </div>

                        </div>

                        <Link to={`/university/${uni.id}`}>
                            <button className="explore-btn">
                                Explore More
                            </button>
                        </Link>

                    </div>

                ))}

            </div>

        </section>
    );
}

export default Universities;