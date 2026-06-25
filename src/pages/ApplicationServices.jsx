import "./ServicesPage.css";

function ApplicationServices() {
  return (
    <div className="service-page">
      <h1>Application Services</h1>

      <div className="service-grid">
        <div className="service-card">
          <h3>Software Installation</h3>
          <p>Windows, MS Office & software setup.</p>
        </div>

        <div className="service-card">
          <h3>Antivirus Installation</h3>
          <p>Virus protection and security setup.</p>
        </div>

        <div className="service-card">
          <h3>System Optimization</h3>
          <p>Improve PC speed and performance.</p>
        </div>

        <div className="service-card">
          <h3>Data Backup</h3>
          <p>Backup and restore solutions.</p>
        </div>
      </div>
    </div>
  );
}

export default ApplicationServices;