import "./About.css";

function About() {
  return (
    <section className="about">
      <div className="about-content">
        <h2>About Ansena Electronics</h2>

        <p>
          Ansena Electronics is a trusted electronic repair and
          installation service provider. We specialize in mobile,
          laptop, TV, WiFi setup, CCTV installation and AC services.
        </p>

        <div className="stats">
          <div>
            <h3>1000+</h3>
            <p>Happy Customers</p>
          </div>

          <div>
            <h3>5+</h3>
            <p>Years Experience</p>
          </div>

          <div>
            <h3>24/7</h3>
            <p>Support</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;