import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginAdmin } from "../api/leadApi.js";
import { saveAdminSession } from "../utils/adminAuth.js";

export default function AdminLogin() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.email.trim() || !form.password.trim()) {
      setError("Please enter admin email and password.");
      return;
    }

    setLoading(true);

    try {
      const data = await loginAdmin({
        email: form.email.trim(),
        password: form.password,
      });

      saveAdminSession(data);
      navigate("/admin");
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Login failed. Please check admin credentials.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="admin-login-page">
      <div className="login-card">
        <span className="section-tag">Admin Access</span>
        <h1>Login to Dashboard</h1>
        <p>
          Only authorized admin can view demo requests, update lead status and
          manage customer enquiries.
        </p>

        <form onSubmit={handleSubmit} className="login-form">
          <label>
            Admin Email
            <input
              type="email"
              name="email"
              placeholder="admin@clientflowcrm.com"
              value={form.email}
              onChange={handleChange}
            />
          </label>

          <label>
            Password
            <input
              type="password"
              name="password"
              placeholder="Enter admin password"
              value={form.password}
              onChange={handleChange}
            />
          </label>

          {error && <div className="admin-error">{error}</div>}

          <button className="btn primary" type="submit" disabled={loading}>
            {loading ? "Checking..." : "Login"}
          </button>
        </form>
      </div>
    </main>
  );
}
