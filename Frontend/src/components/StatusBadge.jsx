
export default function StatusBadge({ status }) {
  return (
    <span className={`status-badge ${status.replace(" ", "-").toLowerCase()}`}>
      {status}
    </span>
  );
}
