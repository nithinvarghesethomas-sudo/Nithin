import { useState } from "react";
import { FaWhatsapp, FaPhone, FaPlus, FaTimes } from "react-icons/fa";
import "./floating.css";

function FloatingActions() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fabContainer">
      {/* Action buttons */}
      {open && (
        <div className="fabMenu">
          <a href="https://wa.me/919361604753" className="fabItem wa">
            <FaWhatsapp />
          </a>

          <a href="tel:9361604753" className="fabItem call">
            <FaPhone />
          </a>
        </div>
      )}

      {/* Main toggle button */}
      <button className="fabMain" onClick={() => setOpen(!open)}>
        {open ? <FaTimes /> : <FaPlus />}
      </button>
    </div>
  );
}

export default FloatingActions;