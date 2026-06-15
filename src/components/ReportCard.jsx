import { Link } from "react-router-dom";

function ReportCard({ report }) {
  return (
    <div style={styles.card}>
      <h3>{report.title}</h3>

      <p style={{ opacity: 0.7 }}>Generated insights & analytics</p>

      <Link to={`/report/${report.id}`}>
        <button>View Report</button>
      </Link>
    </div>
  );
}

const styles = {
  card: {
    padding: "20px",
    background: "rgba(255,255,255,0.05)",
    borderRadius: "15px",
    margin: "15px",
    width: "220px",
    backdropFilter: "blur(10px)",
    border: "1px solid rgba(255,255,255,0.1)",
    transition: "0.3s"
  }
};

export default ReportCard;