import "./Process.css";

function Process() {
  const steps = [
    {
      id: 1,
      title: "Book Service",
      desc: "Choose your service and book online."
    },
    {
      id: 2,
      title: "Technician Contact",
      desc: "Our technician will contact you."
    },
    {
      id: 3,
      title: "Repair / Installation",
      desc: "Professional repair and installation."
    },
    {
      id: 4,
      title: "Delivery & Support",
      desc: "Quality check and customer support."
    }
  ];

  return (
    <section className="process">
      <h2>How It Works</h2>

      <div className="process-grid">
        {steps.map((step) => (
          <div className="process-card" key={step.id}>
            <span>{step.id}</span>
            <h3>{step.title}</h3>
            <p>{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Process;