
import { useState } from "react";

export default function ComplaintForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    studentName: "",
    rollNumber: "",
    department: "",
    facility: "Classroom",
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
    <form className="complaint-form" onSubmit={handleSubmit}>
      <h2>Show Complaint Form</h2>

      <label>Student Name</label>
      <input
        name="studentName"
        value={formData.studentName}
        onChange={handleChange}
        required
      />

      <label>Roll Number</label>
      <input
        name="rollNumber"
        value={formData.rollNumber}
        onChange={handleChange}
        required
      />

      <label>Department</label>
      <input
        name="department"
        value={formData.department}
        onChange={handleChange}
        required
      />

      <label>Facility</label>
      <select
        name="facility"
        value={formData.facility}
        onChange={handleChange}
      >
        {[
          "Classroom",
          "Library",
          "Hostel",
          "Washroom",
          "Laboratory",
          "Canteen",
          "Electricity",
          "Water",
          "Other",
        ].map((facility) => (
          <option key={facility}>{facility}</option>
        ))}
      </select>

      <label>Complaint Title</label>
      <input
        name="title"
        value={formData.title}
        onChange={handleChange}
        required
      />

      <label>Description</label>
      <textarea
        name="description"
        value={formData.description}
        onChange={handleChange}
        required
      />

      <label>Location</label>
      <input
        name="location"
        value={formData.location}
        onChange={handleChange}
        required
      />

      <button type="submit">Submit Complaint</button>
    </form>
  );
}
