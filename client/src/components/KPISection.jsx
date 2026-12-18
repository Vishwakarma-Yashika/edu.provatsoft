import { useEffect, useRef, useState } from "react";
import "../styles/kpi.css";

function Counter({ target, suffix, start }) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!start) return;

        let current = 0;

        const timer = setInterval(() => {
            current += target / 60;

            if (current >= target) {
                current = target;
                clearInterval(timer);
            }

            setCount(Math.floor(current));
        }, 16);

        return () => clearInterval(timer);
    }, [start, target]);

    return <span className="kpi-number">{count}{suffix}</span>;
}

function KPISection() {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) setVisible(true);
            },
            { threshold: 0.3 }
        );

        if (ref.current) observer.observe(ref.current);

        return () => observer.disconnect();
    }, []);

    return (
        <section className="kpi-section" ref={ref}>

            <div className={`kpi-item ${visible ? "show" : ""}`}>
                <Counter target={100} suffix="+" start={visible} />
                <p>Partner Universities</p>
            </div>

            <div className={`kpi-item ${visible ? "show" : ""}`}>
                <Counter target={200} suffix="+" start={visible} />
                <p>Applications</p>
            </div>

            <div className={`kpi-item ${visible ? "show" : ""}`}>
                <Counter target={200} suffix="+" start={visible} />
                <p>Students Guided</p>
            </div>

        </section>
    );
}

export default KPISection;