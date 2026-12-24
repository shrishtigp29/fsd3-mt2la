export default function Dashboard({ stats }) {
  const cards = [
    {
      title: "Total Complaints",
      value: stats.total || 0,
      color: "blue",
    },
    {
      title: "Pending",
      value: stats.pending || 0,
      color: "orange",
    },
    {
      title: "In Progress",
      value: stats.inProgress || 0,
      color: "purple",
    },
    {
      title: "Resolved",
      value: stats.resolved || 0,
      color: "green",
    },
  ];

  return (
    <section className="page-container">
      <div className="page-heading">
        <div>
          <p className="eyebrow">OVERVIEW</p>
          <h1>Dashboard</h1>
          <p className="subtitle">
            Monitor and manage campus facility complaints.
          </p>
        </div>
      </div>

      <div className="stats-grid">
        {cards.map((card) => (
          <div className="stat-card" key={card.title}>
            <div className={`stat-icon ${card.color}`}>
              {card.title === "Total Complaints"
                ? "T"
                : card.title === "Pending"
                ? "P"
                : card.title === "In Progress"
                ? "I"
                : "R"}
            </div>

            <p>{card.title}</p>
            <h2>{card.value}</h2>
          </div>
        ))}
      </div>

      <div className="welcome-card">
        <h2>Welcome to CampusCare</h2>
        <p>
          Submit your campus facility complaints and track their
          progress from submission to resolution.
        </p>
      </div>
    </section>
  );
}