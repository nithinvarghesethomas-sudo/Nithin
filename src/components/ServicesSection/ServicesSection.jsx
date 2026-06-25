import { useState } from "react";
import { popularServices } from "../../data/popularServices";

import ServiceCard from "../ServiceCard/ServiceCard";
import ServiceModal from "../ServiceModal/ServiceModal";

import "./ServicesSection.css";

function ServicesSection() {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <section className="services">
        <h2>Popular Services</h2>

        <div className="services-grid">
          {popularServices.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              openModal={setSelected}
            />
          ))}
        </div>
      </section>

      <ServiceModal
        selected={selected}
        close={() => setSelected(null)}
      />
    </>
  );
}

export default ServicesSection;