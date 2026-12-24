
export default function Navbar({ page, setPage }) {
  const pages = ["Dashboard", "Submit Complaint", "All Complaints"];

  return (
    <nav className="navbar">
      <div className="logo">
        Campus<span>Care</span>
      </div>

      <div className="nav-links">
        {pages.map((item) => (
          <button
            key={item}
            className={page === item ? "active" : ""}
            onClick={() => setPage(item)}
          >
            {item}
          </button>
        ))}
      </div>
    </nav>
  );
}
