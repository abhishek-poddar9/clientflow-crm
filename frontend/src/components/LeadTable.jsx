import { useEffect, useMemo, useState } from "react";
import { deleteLead, getLeads, updateLeadStatus } from "../api/leadApi.js";

const statuses = [
  "New Lead",
  "Contacted",
  "Demo Scheduled",
  "Follow-up Required",
  "Converted",
  "Rejected",
];

const PER_PAGE = 5;

export default function LeadTable() {
  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [page, setPage] = useState(1);
  const [error, setError] = useState("");

  const loadLeads = async () => {
    try {
      const data = await getLeads();
      setLeads(data.leads || []);
      setError("");
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to load leads. Please check backend and admin login.",
      );
    }
  };

  useEffect(() => {
    loadLeads();
  }, []);

  useEffect(() => {
    setPage(1);
  }, [search, filter, fromDate, toDate]);

  const filtered = useMemo(() => {
    return leads.filter((lead) => {
      const query = search.toLowerCase().trim();

      const matchesSearch = [
        lead.name,
        lead.phone,
        lead.email,
        lead.companyName,
        lead.category,
        lead.service,
        lead.status,
        lead.notes,
      ].some((item) => item?.toLowerCase().includes(query));

      const matchesFilter = filter === "All" || lead.status === filter;

      const leadDate = lead.createdAt ? new Date(lead.createdAt) : null;

      const matchesFromDate =
        !fromDate || (leadDate && leadDate >= new Date(fromDate));

      const matchesToDate =
        !toDate || (leadDate && leadDate <= new Date(`${toDate}T23:59:59`));

      return matchesSearch && matchesFilter && matchesFromDate && matchesToDate;
    });
  }, [leads, search, filter, fromDate, toDate]);

  const totalPages = Math.ceil(filtered.length / PER_PAGE) || 1;

  const paginatedLeads = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const stats = {
    total: leads.length,
    new: leads.filter((lead) => lead.status === "New Lead").length,
    demo: leads.filter((lead) => lead.status === "Demo Scheduled").length,
    followUp: leads.filter((lead) => lead.status === "Follow-up Required")
      .length,
    converted: leads.filter((lead) => lead.status === "Converted").length,
  };

  const changeStatus = async (id, status) => {
    try {
      await updateLeadStatus(id, { status });
      loadLeads();
    } catch (error) {
      setError(
        error.response?.data?.message || "Failed to update lead status.",
      );
    }
  };

  const changeNoteLocally = (id, notes) => {
    setLeads((prev) =>
      prev.map((lead) => (lead._id === id ? { ...lead, notes } : lead)),
    );
  };

  const saveNotes = async (id, notes) => {
    try {
      await updateLeadStatus(id, { notes });
      loadLeads();
    } catch (error) {
      setError(error.response?.data?.message || "Failed to save lead notes.");
    }
  };

  const removeLead = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this lead?",
    );

    if (!confirmDelete) return;

    try {
      await deleteLead(id);
      loadLeads();
    } catch (error) {
      setError(error.response?.data?.message || "Failed to delete lead.");
    }
  };

  const formatDate = (date) => {
    if (!date) return "-";
    return new Date(date).toLocaleDateString("en-IN");
  };

  const csvValue = (value) => {
    return `"${String(value || "").replaceAll('"', '""')}"`;
  };

  const exportCSV = () => {
    const headers = [
      "Name",
      "Phone",
      "Email",
      "Company",
      "Industry",
      "Product/App",
      "Status",
      "Notes",
      "Message",
      "Date",
    ];

    const rows = filtered.map((lead) => [
      lead.name,
      lead.phone,
      lead.email,
      lead.companyName,
      lead.category,
      lead.service,
      lead.status,
      lead.notes,
      lead.message,
      formatDate(lead.createdAt),
    ]);

    const csvContent = [headers, ...rows]
      .map((row) => row.map(csvValue).join(","))
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "clientflow-crm-leads.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <>
      {error && <div className="admin-error">{error}</div>}

      <div className="admin-stats">
        <div>
          <strong>{stats.total}</strong>
          <span>Total Leads</span>
        </div>
        <div>
          <strong>{stats.new}</strong>
          <span>New Leads</span>
        </div>
        <div>
          <strong>{stats.demo}</strong>
          <span>Demos</span>
        </div>
        <div>
          <strong>{stats.followUp}</strong>
          <span>Follow-ups</span>
        </div>
        <div>
          <strong>{stats.converted}</strong>
          <span>Converted</span>
        </div>
      </div>

      <div className="admin-tools">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name, phone, email, company..."
        />

        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option>All</option>
          {statuses.map((status) => (
            <option key={status}>{status}</option>
          ))}
        </select>

        <input
          type="date"
          value={fromDate}
          onChange={(e) => setFromDate(e.target.value)}
        />

        <input
          type="date"
          value={toDate}
          onChange={(e) => setToDate(e.target.value)}
        />

        <button onClick={exportCSV}>Excel</button>
        <button onClick={loadLeads}>Refresh</button>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Customer</th>
              <th>Company</th>
              <th>Industry</th>
              <th>Product / App</th>
              <th>Status</th>
              <th>Notes</th>
              <th>Message</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {paginatedLeads.length === 0 ? (
              <tr>
                <td colSpan="9" className="empty">
                  No leads found.
                </td>
              </tr>
            ) : (
              paginatedLeads.map((lead) => (
                <tr key={lead._id}>
                  <td>
                    <strong>{lead.name}</strong>
                    <small>{lead.phone}</small>
                    <small>{lead.email}</small>
                  </td>

                  <td>{lead.companyName}</td>
                  <td>{lead.category}</td>
                  <td>{lead.service}</td>

                  <td>
                    <select
                      value={lead.status}
                      onChange={(e) => changeStatus(lead._id, e.target.value)}
                    >
                      {statuses.map((status) => (
                        <option key={status}>{status}</option>
                      ))}
                    </select>
                  </td>

                  <td>
                    <textarea
                      className="notes-input"
                      value={lead.notes || ""}
                      onChange={(e) =>
                        changeNoteLocally(lead._id, e.target.value)
                      }
                      placeholder="Add follow-up note"
                    />

                    <button
                      className="small-btn"
                      onClick={() => saveNotes(lead._id, lead.notes || "")}
                    >
                      Save
                    </button>
                  </td>

                  <td>{lead.message || "-"}</td>
                  <td>{formatDate(lead.createdAt)}</td>

                  <td>
                    <button
                      className="delete"
                      onClick={() => removeLead(lead._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="pagination">
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>
          Previous
        </button>

        <span>
          Page {page} of {totalPages} | Showing {paginatedLeads.length} of{" "}
          {filtered.length} leads
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </>
  );
}
