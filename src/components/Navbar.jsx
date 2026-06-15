import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div style={styles.nav}>
      <h2 style={styles.logo}>📊 Report AI</h2>

      <div>
        <Link to="/" style={styles.link}>Dashboard</Link>
        <Link to="/create" style={styles.link}>Create</Link>
        <Link to="/query" style={styles.link}>Query</Link>
      </div>
    </div>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "20px 40px",
    background: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(10px)",
    borderBottom: "1px solid rgba(255,255,255,0.1)"
  },
  logo: {
    color: "#a78bfa"
  },
  link: {
    marginLeft: "20px",
    color: "#cbd5f5",
    textDecoration: "none"
  }
};

export default Navbar;