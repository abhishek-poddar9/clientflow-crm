import heroImage from "../assets/hero-crm.svg";

export default function Hero({ onBookDemoClick, onExploreClick }) {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-content">
          <span className="badge">Business Apps • CRM • Automation</span>
          <h1>Custom business apps for every industry</h1>
          <p>
            We build CRM, automation, booking, workflow and dashboard apps for
            different industries. Select an industry category, explore products
            and book a demo for your business requirement.
          </p>
          <div className="hero-actions">
            <button className="btn primary" onClick={onBookDemoClick}>
              Book Demo
            </button>
            <button className="btn secondary" onClick={onExploreClick}>
              Explore Solutions
            </button>
          </div>
          <div className="trust-row">
            <span>✓ Industry Categories</span>
            <span>✓ 16 Products / Apps</span>
            <span>✓ Demo Leads Dashboard</span>
          </div>
        </div>
        <div className="hero-image">
          <img src={heroImage} alt="Business app dashboard illustration" />
        </div>
      </div>
    </section>
  );
}
