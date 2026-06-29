export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h2>ClientFlowCRM</h2>
          <p>
            CRM solutions for leads, customers, sales, follow-ups, demo requests
            and support.
          </p>
        </div>
        <div>
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#solutions">Solutions</a>
          <a href="#services">Services</a>
        </div>
        <div>
          <h3>Contact</h3>
          <p>+91 7656767878</p>
          <p>info@clientflowcrm.com</p>
          <a
            href="https://www.linkedin.com/in/abhishek-poddar-91b49321b/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </div>
      <p className="copy">
        © 2026 ClientFlowCRM Solutions. All rights reserved.
      </p>
    </footer>
  );
}
