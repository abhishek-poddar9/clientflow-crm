import { services } from "../data/services.js";

export default function SelectedCategory({
  category,
  onServiceClick,
  onBookDemoClick,
}) {
  if (!category) return null;
  const related = services.filter((service) =>
    category.relatedServices.includes(service.id),
  );
  return (
    <section className="selected">
      <div className="container">
        <div className="selected-box">
          <div className="selected-head">
            <div>
              <span className="section-tag">Selected Industry</span>
              <h2>
                {category.icon} {category.title}
              </h2>
              <p>{category.description}</p>
            </div>
            <button
              className="btn primary"
              onClick={() => onBookDemoClick(category, null)}
            >
              Book Demo for {category.title}
            </button>
          </div>
          <h3>Related products/apps for {category.title}</h3>
          <div className="related-grid">
            {related.map((service) => (
              <button
                key={service.id}
                onClick={() => onServiceClick(service, category)}
              >
                <span>{service.icon}</span>
                <div>
                  <strong>{service.title}</strong>
                  <small>{service.short}</small>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
