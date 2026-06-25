import "./ServicesPage.css";

function CCTVServices() {
  return (
    <div className="service-page">
      <h1>CCTV Services</h1>

      <div className="service-grid">
        <div className="service-card">
          <h3>CCTV Installation</h3>
          <p>Home and office security camera setup.</p>
        </div>

        <div className="service-card">
          <h3>DVR Setup</h3>
          <p>Recording and monitoring solutions.</p>
        </div>

        <div className="service-card">
          <h3>Camera Maintenance</h3>
          <p>Repair and servicing of cameras.</p>
        </div>

        <div className="service-card">
          <h3>Remote Monitoring</h3>
          <p>Mobile and PC viewing configuration.</p>
        </div>
      </div>
    </div>
  );
}

export default CCTVServices;