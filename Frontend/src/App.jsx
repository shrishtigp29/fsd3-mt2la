import { useState, useEffect, useCallback } from "react";

import Navbar from "./components/Navbar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import SubmitComplaint from "./pages/SubmitComplaint.jsx";
import Complaints from "./pages/Complaints.jsx";
import ComplaintDetails from "./pages/ComplaintDetails.jsx";

import {
  getComplaints,
  createComplaint,
  updateComplaint,
  deleteComplaint,
  getDashboard,
} from "./services/complaint.service.js";

export default function App() {
  const [page, setPage] = useState("Dashboard");
  const [items, setItems] = useState([]);
  const [stats, setStats] = useState({});
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState("");

  const refresh = useCallback(async () => {
    try {
      const complaints = await getComplaints();
      const dashboard = await getDashboard();

      setItems(complaints);
      setStats(dashboard);
      setError("");
    } catch (err) {
      setError(
        err.message + " — Check backend and MongoDB are running."
      );
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const submit = async (data) => {
    try {
      await createComplaint(data);
      await refresh();
      setPage("All Complaints");

      alert("Complaint submitted successfully!");
    } catch (err) {
      alert(err.message);
    }
  };

  const status = async (id, newStatus) => {
    try {
      await updateComplaint(id, { status: newStatus });
      await refresh();
    } catch (err) {
      alert(err.message);
    }
  };

  const remove = async (id) => {
    if (confirm("Are you sure you want to delete this complaint?")) {
      try {
        await deleteComplaint(id);
        await refresh();
      } catch (err) {
        alert(err.message);
      }
    }
  };

  return (
    <>
      <Navbar
        page={page}
        setPage={(p) => {
          setSelected(null);
          setPage(p);
        }}
      />

      <main>
        {error && <p className="error">{error}</p>}

        {page === "Dashboard" && <Dashboard stats={stats} />}

        {page === "Submit Complaint" && (
          <SubmitComplaint onSubmit={submit} />
        )}

        {page === "All Complaints" && !selected && (
          <Complaints
            items={items}
            onStatus={status}
            onDelete={remove}
            onDetails={(complaint) => setSelected(complaint)}
          />
        )}

        {selected && (
          <ComplaintDetails
            complaint={selected}
            onBack={() => setSelected(null)}
          />
        )}
      </main>

      <footer>
        Name: Shrishti Gupta | Roll Number: 2603201000012
      </footer>
    </>
  );
}