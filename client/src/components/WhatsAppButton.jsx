import "../styles/whatsapp.css";

export default function WhatsAppButton() {
    const phoneNumber = "8910001280";
    const message = "Hi, I need assistance regarding admissions.";

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    return (
        <a
            href={whatsappURL}
            className="whatsapp-float"
            target="_blank"
            rel="noopener noreferrer"
        >
            <img
                src="https://cdn-icons-png.flaticon.com/512/733/733585.png"
                alt="WhatsApp"
            />
        </a>
    );
}