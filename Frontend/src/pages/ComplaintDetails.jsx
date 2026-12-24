export default function ComplaintDetails({ complaint, onBack }) {
  return (
    <section className="page-container">
      <div className="page-heading">
        <div>
          <p className="eyebrow">COMPLAINT INFORMATION</p>
          <h1>Complaint Details</h1>
        </div>

        <button className="secondary-button" onClick={onBack}>
          Back to Complaints
        </button>
      </div>

      <div className="details-card">
        <div className="details-header">
          <h2>{complaint.title}</h2>

          <span
            className={`status-badge ${complaint.status
              .toLowerCase()
              .replace(" ", "-")}`}
          >
            {complaint.status}
          </span>
        </div>

        <div className="details-grid">
          <div>
            <label>Student Name</label>
            <p>{complaint.studentName}</p>
          </div>

          <div>
            <label>Roll Number</label>
            <p>{complaint.rollNumber}</p>
          </div>

          <div>
            <label>Department</label>
            <p>{complaint.department}</p>
          </div>

          <div>
            <label>Facility</label>
            <p>{complaint.facility}</p>
          </div>

          <div>
            <label>Location</label>
            <p>{complaint.location}</p>
          </div>

          <div>
            <label>Submitted On</label>
            <p>
              {new Date(complaint.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        <div className="description-box">
          <label>Description</label>
          <p>{complaint.description}</p>
        </div>
      </div>
    </section>
  );
}