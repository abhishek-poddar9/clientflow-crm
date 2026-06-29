import { services } from "../data/services.js";

export default function Services({ onServiceClick }) {
  return (
    <section id="services" className="section services">
      <div className="container">
        <div className="section-heading">
          <span className="section-tag">Products / Apps</span>
          <h2>16 products for business operations</h2>
          <p>
            These products cover CRM, automation, booking, project management,
            finance, dashboards and custom business solutions.
          </p>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <button
              className="service-card"
              key={service.id}
              onClick={() => onServiceClick(service)}
            >
              <span>{service.icon}</span>
              <h3>{service.title}</h3>
              <p>{service.short}</p>
              <b>Open Detail →</b>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
