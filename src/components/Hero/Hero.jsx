import { Link } from "react-router-dom";
import heroImage from "../../assets/hero/hero1.png";
import "./Hero.css";

function Hero() {
  return (
    <section
      className="hero"
      style={{
        backgroundImage: `url(${heroImage})`,
      }}
    >
      <div className="hero-content">
        <h1>Welcome toAnsena Electronics</h1>

        <p>
          Your Trusted Electronic Service Center
          <br />
          Mobile Repair • Laptop Repair • TV Repair
          <br />
          WiFi Setup • AC Service • Installation Support
        </p>

        <div className="hero-buttons">
          <Link to="/booking" className="btn-primary">
            Book Service
          </Link>

          <Link to="/repair" className="btn-secondary">
            Explore Services
          </Link>
        </div>

        <div className="hero-features">
          <div>✓ Same Day Service</div>
          <div>✓ Expert Technicians</div>
          <div>✓ Affordable Pricing</div>
        </div>
      </div>
    </section>
  );
}

export default Hero;