import { FaWhatsapp } from "react-icons/fa";
import "./whatsapp.css";

function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/919361604753"
      className="waButton"
      target="_blank"
    >
      <FaWhatsapp size={30} />
    </a>
  );
}

export default WhatsAppButton;