import "./ServiceCard.css";

function ServiceCard({ service, openModal }) {
  return (
    <div
      className="service-card"
      onClick={() => openModal(service)}
    >
      <img src={service.image} alt={service.title} />

      <div className="service-content">
        <h3>{service.title}</h3>
      </div>
    </div>
  );
}

export default ServiceCard;