import aboutImage from "../assets/about-crm.svg";

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container about-grid">
        <div>
          <span className="section-tag">About Us</span>
          <h2>A simple CRM website for managing demo requests</h2>
          <p>
            This CRM project helps businesses collect demo requests, store
            leads, and manage customer follow-ups from an admin dashboard.
          </p>
          <div className="about-points">
            <div>
              <strong>01</strong>
              <span>Select Industry</span>
            </div>
            <div>
              <strong>02</strong>
              <span>Choose Product</span>
            </div>
            <div>
              <strong>03</strong>
              <span>Book Demo</span>
            </div>
          </div>
        </div>
        <img src={aboutImage} alt="Business app process" />
      </div>
    </section>
  );
}
