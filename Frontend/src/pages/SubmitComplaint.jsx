import { useState } from "react";

export default function SubmitComplaint({ onSubmit }) {
  const [formData, setFormData] = useState({
    studentName: "",
    rollNumber: "",
    department: "",
    facility: "",
    title: "",
    description: "",
    location: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <section className="page-container">
      <div className="page-heading">
        <div>
          <p className="eyebrow">NEW REQUEST</p>
          <h1>Submit Complaint</h1>
          <p className="subtitle">
            Report a campus facility issue.
          </p>
        </div>
      </div>

      <form className="complaint-form" onSubmit={handleSubmit}>
        <h2>Student Information</h2>

        <div className="form-grid">
          <div className="form-group">
            <label>Student Name</label>
            <input
              type="text"
              name="studentName"
              value={formData.studentName}
              onChange={handleChange}
              placeholder="Enter your name"
              required
            />
          </div>

          <div className="form-group">
            <label>Roll Number</label>
            <input
              type="text"
              name="rollNumber"
              value={formData.rollNumber}
              onChange={handleChange}
              placeholder="Enter your roll number"
              required
            />
          </div>

          <div className="form-group">
            <label>Department</label>
            <input
              type="text"
              name="department"
              value={formData.department}
              onChange={handleChange}
              placeholder="Enter department"
              required
            />
          </div>

          <div className="form-group">
            <label>Facility</label>
            <select
              name="facility"
              value={formData.facility}
              onChange={handleChange}
              required
            >
              <option value="">Select facility</option>
              <option value="Classroom">Classroom</option>
              <option value="Library">Library</option>
              <option value="Hostel">Hostel</option>
              <option value="Washroom">Washroom</option>
              <option value="Laboratory">Laboratory</option>
              <option value="Canteen">Canteen</option>
              <option value="Electricity">Electricity</option>
              <option value="Water">Water</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <h2>Complaint Details</h2>

        <div className="form-group">
          <label>Complaint Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter complaint title"
            required
          />
        </div>

        <div className="form-group">
          <label>Location</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="Enter location"
            required
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe the issue in detail"
            rows="5"
            required
          />
        </div>

        <button type="submit" className="primary-button">
          Submit Complaint
        </button>
      </form>
    </section>
  );
}