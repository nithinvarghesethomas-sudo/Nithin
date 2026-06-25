import "./ServicesPage.css";

function ITServices() {
  return (
    <div className="service-page">
      <h1>IT Services</h1>

      <div className="service-grid">
        <div className="service-card">
          <h3>Network Setup</h3>
          <p>LAN, WAN and office networking.</p>
        </div>

        <div className="service-card">
          <h3>WiFi Installation</h3>
          <p>Router configuration and setup.</p>
        </div>

        <div className="service-card">
          <h3>Server Maintenance</h3>
          <p>Server installation and support.</p>
        </div>

        <div className="service-card">
          <h3>Cloud Solutions</h3>
          <p>Cloud storage and backup setup.</p>
        </div>
      </div>
    </div>
  );
}

export default ITServices;