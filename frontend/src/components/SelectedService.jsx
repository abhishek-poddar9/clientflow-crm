import { categories } from "../data/categories.js";

export default function SelectedService({
  service,
  category,
  onBookDemoClick,
}) {
  if (!service) return null;
  const usefulFor = categories.filter((cat) =>
    cat.relatedServices.includes(service.id),
  );
  return (
    <section className="selected selected-service">
      <div className="container">
        <div className="selected-box service-detail">
          <div>
            <span className="section-tag">Selected Product</span>
            <h2>
              {service.icon} {service.title}
            </h2>
            <p>{service.description}</p>
            {category && (
              <div className="highlight">
                Selected industry: <strong>{category.title}</strong>
              </div>
            )}
            <h3>This product is useful for</h3>
            <div className="tag-row">
              {usefulFor.map((cat) => (
                <span key={cat.id}>
                  {cat.icon} {cat.title}
                </span>
              ))}
            </div>
          </div>
          <button
            className="btn primary"
            onClick={() => onBookDemoClick(category, service)}
          >
            Book Demo for {service.title}
          </button>
        </div>
      </div>
    </section>
  );
}
