import { useEffect, useState } from "react";
import { categories } from "../data/categories.js";
import { services } from "../data/services.js";
import { createLead } from "../api/leadApi.js";
import demoImage from "../assets/book-demo.svg";

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  companyName: "",
  category: "",
  service: "",
  message: "",
};

export default function BookDemoForm({ selectedCategory, selectedService }) {
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState("");
  const [isError, setIsError] = useState(false);
  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      category: selectedCategory?.title || prev.category,
      service: selectedService?.title || prev.service,
    }));
  }, [selectedCategory, selectedService]);
  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "phone") {
      setForm((prev) => ({
        ...prev,
        phone: value.replace(/\D/g, "").slice(0, 10),
      }));
      return;
    }
    setForm((prev) => ({ ...prev, [name]: value }));
  };
  const validateForm = () => {
    if (form.name.trim().length < 2) return "Please enter a valid name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      return "Please enter a valid email address.";
    if (!/^[0-9]{10}$/.test(form.phone.trim()))
      return "Please enter a valid 10-digit phone number.";
    return "";
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setNotice("");
    setIsError(false);
    const validationMessage = validateForm();
    if (validationMessage) {
      setNotice(validationMessage);
      setIsError(true);
      return;
    }
    setLoading(true);
    try {
      const finalFormData = {
        ...form,
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim(),
        companyName: form.companyName.trim(),
        message: form.message.trim(),
      };
      const res = await createLead(finalFormData);
      setNotice(res.message || "Demo request submitted successfully.");
      setIsError(false);
      setForm(emptyForm);
    } catch (error) {
      setNotice(
        error.response?.data?.message ||
          "Backend/MongoDB run karo, phir form submit hoga.",
      );
      setIsError(true);
    } finally {
      setLoading(false);
    }
  };
  return (
    <section id="book-demo" className="section demo">
      <div className="container demo-grid">
        <div className="demo-info">
          <span className="section-tag">Book A Demo</span>
          <h2>Discuss your business app requirement</h2>
          <p>
            Select your industry category and product/app requirement. After
            submitting this form, the request will be saved in MongoDB and shown
            in the admin dashboard for follow-up.
          </p>
          <img src={demoImage} alt="Book Demo Form Illustration" />
        </div>
        <form className="demo-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label>
              Full Name
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter name"
                minLength="2"
                required
              />
            </label>
            <label>
              Phone Number
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Enter 10-digit phone"
                inputMode="numeric"
                pattern="[0-9]{10}"
                maxLength="10"
                required
              />
            </label>
          </div>
          <div className="form-row">
            <label>
              Email
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter email"
                required
              />
            </label>
            <label>
              Company Name
              <input
                name="companyName"
                value={form.companyName}
                onChange={handleChange}
                placeholder="Enter company"
                required
              />
            </label>
          </div>
          <div className="form-row">
            <label>
              Industry Category
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                required
              >
                <option value="">Select Industry</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.title}>
                    {cat.title}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Product / App
              <select
                name="service"
                value={form.service}
                onChange={handleChange}
                required
              >
                <option value="">Select Product</option>
                {services.map((ser) => (
                  <option key={ser.id} value={ser.title}>
                    {ser.title}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label>
            Requirement Message
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Tell us your requirement"
              rows="4"
            />
          </label>
          <button className="btn primary submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit Demo Request"}
          </button>
          {notice && (
            <p className={isError ? "notice error-notice" : "notice"}>
              {notice}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
