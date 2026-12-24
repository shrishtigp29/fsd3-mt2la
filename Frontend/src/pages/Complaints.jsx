export default function Complaints({
  items,
  onStatus,
  onDelete,
  onDetails,
}) {
  return (
    <section className="page-container">
      <div className="page-heading">
        <div>
          <p className="eyebrow">MANAGEMENT</p>
          <h1>All Complaints</h1>
          <p className="subtitle">
            View, update, and manage all complaints.
          </p>
        </div>
      </div>

      <div className="table-container">
        <table className="complaints-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Complaint</th>
              <th>Facility</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {items.length === 0 ? (
              <tr>
                <td colSpan="5" className="empty-message">
                  No complaints found.
                </td>
              </tr>
            ) : (
              items.map((complaint) => (
                <tr key={complaint._id}>
                  <td>
                    <strong>{complaint.studentName}</strong>
                    <small>{complaint.rollNumber}</small>
                  </td>

                  <td>
                    <strong>{complaint.title}</strong>
                    <small>{complaint.location}</small>
                  </td>

                  <td>{complaint.facility}</td>

                  <td>
                    <select
                      className={`status-select ${complaint.status
                        .toLowerCase()
                        .replace(" ", "-")}`}
                      value={complaint.status}
                      onChange={(e) =>
                        onStatus(complaint._id, e.target.value)
                      }
                    >
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Resolved">Resolved</option>
                    </select>
                  </td>

                  <td>
                    <div className="action-buttons">
                      <button
                        className="view-button"
                        onClick={() => onDetails(complaint)}
                      >
                        View
                      </button>

                      <button
                        className="delete-button"
                        onClick={() => onDelete(complaint._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}