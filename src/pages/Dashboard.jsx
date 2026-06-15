import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import ReportCard from "../components/ReportCard";
import { getReports } from "../services/api";

function Dashboard() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await getReports();
      setReports(res.data);
    };
    fetchData();
  }, []);

  return (
    <div>
      <Navbar />

      <div style={{ padding: "30px" }}>
        <h1>Dashboard</h1>

        <div style={{ display: "flex", flexWrap: "wrap" }}>
          {reports.map((r) => (
            <ReportCard key={r.id} report={r} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;