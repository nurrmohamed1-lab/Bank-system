
import { useState } from "react";
import "./MyRequests.css";
import NewRequest from "./NewRequest";

function MyRequests() {
  const [showNewRequest, setShowNewRequest] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All statuses");

  const requests = [
    {
      id: "REQ-2048",
      type: "Personal loan",
      date: "16 Jun 2025",
      status: "Under Review",
      assigned: "Jordan Lee",
    },
    {
      id: "REQ-2047",
      type: "Credit card",
      date: "15 Jun 2025",
      status: "Pending",
      assigned: "Unassigned",
    },
    {
      id: "REQ-2043",
      type: "New savings account",
      date: "12 Jun 2025",
      status: "Approved",
      assigned: "Taylor Reed",
    },
    {
      id: "REQ-2039",
      type: "Address inquiry",
      date: "10 Jun 2025",
      status: "Approved",
      assigned: "Casey Park",
    },
    {
      id: "REQ-2032",
      type: "Limit increase",
      date: "04 Jun 2025",
      status: "Rejected",
      assigned: "Taylor Reed",
    },
  ];

  const filteredRequests = requests.filter((request) => {
    const matchesSearch =
      request.id.toLowerCase().includes(search.toLowerCase()) ||
      request.type.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All statuses" ||
      request.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  if (showNewRequest) {
    return (
      <NewRequest
        onBack={() => setShowNewRequest(false)}
      />
    );
  }

  return (
    <div className="my-requests-page">
      <div className="my-requests-heading">
        <div>
          <h1>My requests</h1>
          <p>Every request, every update, all in one place.</p>
        </div>

        <button
          className="new-request-btn"
          onClick={() => setShowNewRequest(true)}
        >
          + New request
        </button>
      </div>

      <div className="request-stats">
        <div className="request-stat-card">
          <p>All requests</p>
          <h2>8</h2>
        </div>

        <div className="request-stat-card">
          <p>Pending</p>
          <h2>2</h2>
        </div>

        <div className="request-stat-card">
          <p>Under review</p>
          <h2>1</h2>
        </div>

        <div className="request-stat-card">
          <p>Approved</p>
          <h2>4</h2>
        </div>
      </div>

      <div className="request-search-area">
        <label>Search requests</label>

        <div className="request-search-controls">
          <input
            type="text"
            placeholder="Search by request ID or type"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option>All statuses</option>
            <option>Pending</option>
            <option>Under Review</option>
            <option>Approved</option>
            <option>Rejected</option>
          </select>
        </div>
      </div>

      <div className="requests-table-card">
        <div className="requests-table-heading">
          <h3>Your requests ↓</h3>
          <span>View all →</span>
        </div>

        <div className="requests-table-scroll">
          <table className="requests-table">
            <thead>
              <tr>
                <th>Request ID</th>
                <th>Type</th>
                <th>Submitted</th>
                <th>Status</th>
                <th>Assigned to</th>
              </tr>
            </thead>

            <tbody>
              {filteredRequests.length > 0 ? (
                filteredRequests.map((request) => (
                  <tr key={request.id}>
                    <td>{request.id}</td>
                    <td>{request.type}</td>
                    <td>{request.date}</td>
                    <td>
                      <span
                        className={`request-status ${request.status
                          .toLowerCase()
                          .replace(" ", "-")}`}
                      >
                        {request.status}
                      </span>
                    </td>
                    <td>{request.assigned}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="no-requests">
                    No requests found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="requests-table-footer">
          Showing {filteredRequests.length} of {requests.length} requests
        </div>
      </div>
    </div>
  );
}
export default MyRequests;
