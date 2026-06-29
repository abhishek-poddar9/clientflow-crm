import { Link, useNavigate } from "react-router-dom";
import LeadTable from "../components/LeadTable.jsx";
import { getAdminUser, logoutAdmin } from "../utils/adminAuth.js";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const admin = getAdminUser();

  const handleLogout = () => {
    logoutAdmin();
    navigate("/admin/login");
  };

  return (
    <main className="admin-page">
      <div className="container">
        <div className="admin-header">
          <div>
            <span className="section-tag">Admin Dashboard</span>
            <h1>Demo Requests</h1>
            <p>
              All submitted demo requests will appear here. Admin can update
              status and manage business app leads.
            </p>
            {admin?.email && <small>Logged in as: {admin.email}</small>}
          </div>

          <div className="admin-actions">
            <Link className="btn secondary" to="/">
              ← Back to Website
            </Link>
            <button className="btn logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>

        <LeadTable />
      </div>
    </main>
  );
}
