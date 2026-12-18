import "../styles/journey.css";

function AdmissionJourney() {
    const steps = [
        { id: "01", title: "Create Profile" },
        { id: "02", title: "Career Guidance" },
        { id: "03", title: "University Selection" },
        { id: "04", title: "Apply Online" },

        { id: "05", title: "Document Review" },
        { id: "06", title: "Admission Offer" },
        { id: "07", title: "Internship Support" },
        { id: "08", title: "Career Readiness" }
    ];

    return (
        <section className="journey-section">

            <div className="journey-heading">
                <h2>Your Admission & Career Roadmap</h2>
            </div>

            <div className="admission-journey-grid">

                {steps.map((step) => (
                    <div className="admission-journey-step" key={step.id}>

                        <div className="admission-step-circle">

                            <span className="admission-step-id">
                                {step.id}
                            </span>

                            <span className="admission-step-title">
                                {step.title}
                            </span>

                        </div>

                    </div>
                ))}

            </div>

        </section>
    );
}

export default AdmissionJourney;