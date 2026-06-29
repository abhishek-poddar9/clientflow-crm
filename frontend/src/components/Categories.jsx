import { categories } from "../data/categories.js";

export default function Categories({ onCategoryClick }) {
  return (
    <section id="solutions" className="section categories">
      <div className="container">
        <div className="section-heading">
          <span className="section-tag">Industry Categories</span>
          <h2>Choose your industry</h2>
          <p>
            Select an industry category to see which products and apps are
            useful for that business type.
          </p>
        </div>
        <div className="card-grid">
          {categories.map((category) => (
            <button
              className="category-card"
              key={category.id}
              onClick={() => onCategoryClick(category)}
            >
              <span>{category.icon}</span>
              <h3>{category.title}</h3>
              <p>{category.description}</p>
              <small>{category.audience}</small>
              <b>View Related Products →</b>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
