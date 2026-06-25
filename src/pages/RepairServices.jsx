import { Link } from "react-router-dom";
import "./RepairServices.css";

function RepairServices() {
  const services = [
    {
      title: "Application Services",
      path: "/application",
      icon: "💻",
    },
    {
      title: "CCTV Services",
      path: "/cctv",
      icon: "📹",
    },
    {
      title: "Electrical Services",
      path: "/electrical",
      icon: "⚡",
    },
    {
      title: "IT Services",
      path: "/it",
      icon: "🌐",
    },
  ];

  return (
    <section className="repair-page">
      <h1>Our Professional Services</h1>

      <div className="repair-grid">
        {services.map((service, index) => (
          <div key={index} className="repair-card">
            <div className="repair-icon">
              {service.icon}
            </div>

            <h2>{service.title}</h2>

            <Link to={service.path}>
              <button>View Services</button>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

export default RepairServices;