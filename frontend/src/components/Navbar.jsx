import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import { categories } from "../data/categories.js";
import { services } from "../data/services.js";

export default function Navbar({
  onCategoryClick,
  onServiceClick,
  onBookDemoClick,
}) {
  const [isSolutionsOpen, setIsSolutionsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsSolutionsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const handleCategoryClick = (category) => {
    onCategoryClick(category);
    setIsSolutionsOpen(false);
  };
  const handleServiceClick = (service) => {
    onServiceClick(service);
    setIsSolutionsOpen(false);
  };
  const handleBookDemo = () => {
    onBookDemoClick();
    setIsSolutionsOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="logo">
          <img src={logo} alt="ClientFlow CRM Logo" />
        </Link>
        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <div className="mega" ref={dropdownRef}>
            <button
              type="button"
              className="nav-button"
              onClick={() => setIsSolutionsOpen(!isSolutionsOpen)}
            >
              Solutions ▾
            </button>
            {isSolutionsOpen && (
              <div className="mega-menu">
                <div>
                  <h4>Industry Categories</h4>
                  {categories.map((category) => (
                    <button
                      type="button"
                      key={category.id}
                      onClick={() => handleCategoryClick(category)}
                    >
                      <span>{category.icon}</span>
                      {category.title}
                    </button>
                  ))}
                </div>
                <div>
                  <h4>16 Products / Apps</h4>
                  <div className="dropdown-services">
                    {services.map((service) => (
                      <button
                        type="button"
                        key={service.id}
                        onClick={() => handleServiceClick(service)}
                      >
                        <span>{service.icon}</span>
                        {service.title}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="mega-cta">
                  <h3>Need a business app?</h3>
                  <p>Select industry, choose product/app and book a demo.</p>
                  <button type="button" onClick={handleBookDemo}>
                    Book Demo
                  </button>
                </div>
              </div>
            )}
          </div>
          <a href="#services">Products</a>
          <button
            type="button"
            className="nav-button demo-link"
            onClick={handleBookDemo}
          >
            Book Demo
          </button>
        </nav>
      </div>
    </header>
  );
}
