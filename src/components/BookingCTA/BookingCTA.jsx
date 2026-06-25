import { Link } from "react-router-dom";
import "./BookingCTA.css";

function BookingCTA() {
  return (
    <section className="booking-cta">
      <h2>Need Electronic Service?</h2>

      <p>
        Book your repair or installation service today.
      </p>

      <Link to="/booking" className="cta-btn">
        Book Now
      </Link>
    </section>
  );
}

export default BookingCTA;