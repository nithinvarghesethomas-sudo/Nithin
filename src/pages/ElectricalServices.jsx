import "./ServicesPage.css";

function ElectricalServices() {
  return (
    <div className="service-page">
      <h1>Electrical Services</h1>

      <div className="service-grid">
        <div className="service-card">
          <h3>Wiring Installation</h3>
          <p>Residential and commercial wiring.</p>
        </div>

        <div className="service-card">
          <h3>Switch Board Repair</h3>
          <p>Repair damaged switches and sockets.</p>
        </div>

        <div className="service-card">
          <h3>UPS Installation</h3>
          <p>Power backup setup and maintenance.</p>
        </div>

        <div className="service-card">
          <h3>Lighting Solutions</h3>
          <p>LED and decorative lighting setup.</p>
        </div>
      </div>
    </div>
  );
}

export default ElectricalServices;