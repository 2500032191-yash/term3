import { useState } from "react";
import Navbar from "../components/Navbar";
import ChartView from "../components/ChartView";
import Filters from "../components/Filters";

function ViewReport() {
  const [chartData, setChartData] = useState([12, 19, 8, 25]);

  // 👇 ADD YOUR FUNCTION HERE
 const handleFilter = async ({ date }) => {
  console.log("🔥 Selected date:", date);

  try {
    const token = "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJhZG1pbiIsImlhdCI6MTc3OTY4Njg3NywiZXhwIjoxNzc5NjkwNDc3fQ.DASHy6pByqffrK9CP3nwVFWup2A7X9VLyWLW3HZ76oc";

    const res = await fetch(
      `http://localhost:8082/api/reports/filter?date=${date}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await res.json();

    console.log("📊 API RESPONSE:", data);

    setChartData([data.length]);
  } catch (err) {
    console.error("❌ ERROR:", err);
  }
};

  return (
    <div>
      <Navbar />
      <h1>Report</h1>

      {/* 👇 THIS connects Filters → function */}
      <Filters onApply={handleFilter} />

      {/* 👇 THIS sends updated data → chart */}
      <ChartView data={chartData} />
    </div>
  );
}

export default ViewReport;