import "./ContactSection.css";

function ContactSection() {
  return (
    <section className="contact-section">
      <div className="contact-container">
        <h2>Visit Our Shop</h2>
        <p className="contact-subtitle">Get Expert Service for Your Electronics</p>

        <div className="contact-content">
          {/* Contact Info Cards */}
          <div className="contact-cards">
            <div className="info-card">
              <div className="info-icon">📞</div>
              <h3>Phone</h3>
              <p>+91 9876543210</p>
              <p className="info-time">Call us 9 AM - 9 PM</p>
            </div>
            <div className="info-card">
              <div className="info-icon">📧</div>
              <h3>Email</h3>
              <p>ansenaelectronics@gmail.com</p>
              <p className="info-time">Response within 24 hours</p>
            </div>
            <div className="info-card">
              <div className="info-icon">📍</div>
              <h3>Location</h3>
              <p>Ansena Electronics</p>
              <p>Kattur, Tamil Nadu - 609109</p>
            </div>
            <div className="info-card">
              <div className="info-icon">⏰</div>
              <h3>Working Hours</h3>
              <p>Mon - Sat: 9:00 AM - 9:00 PM</p>
              <p>Sunday: 10:00 AM - 8:00 PM</p>
            </div>
          </div>

          {/* Map Container */}
          <div className="map-wrapper">
            <div className="map-container">
              <iframe
                title="Ansena Electronics Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3917.4396774862507!2d79.1194!3d11.0127!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a53f0e0e0e0e0e1%3A0x1234567890abcdef!2sKattur%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;