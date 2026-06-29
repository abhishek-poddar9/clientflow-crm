export default function HowItWorks() {
  const steps = [
    [
      "Select Industry",
      "Visitor selects an industry like Healthcare, Education, Retail or Manufacturing.",
    ],
    [
      "View Products",
      "Website shows related products/apps useful for that selected industry.",
    ],
    [
      "Book Demo",
      "Visitor submits the demo form with selected industry and product requirement.",
    ],
    [
      "Admin Tracks Lead",
      "Request is saved in MongoDB and admin can update the lead status.",
    ],
  ];
  return (
    <section className="section flow">
      <div className="container">
        <div className="section-heading center">
          <span className="section-tag">Website Working</span>
          <h2>How this business app website works</h2>
          <p>
            The flow is simple: industry selection, product selection, demo
            request and admin lead tracking.
          </p>
        </div>
        <div className="flow-grid">
          {steps.map((step, index) => (
            <div className="flow-card" key={step[0]}>
              <strong>{index + 1}</strong>
              <h3>{step[0]}</h3>
              <p>{step[1]}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
