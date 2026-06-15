import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function ChartView({ data }) {
  const chartData = {
  labels: ["Reports Count 📊"],

  datasets: [
    {
      label: "Reports on Selected Date",
      data: data || [0],

      backgroundColor: [
        "rgba(99, 102, 241, 0.7)"
      ],

      borderColor: [
        "rgba(99, 102, 241, 1)"
      ],

      borderWidth: 2,
      borderRadius: 10,   // 🔥 rounded bars
    }
  ]
};
const options = {
  responsive: true,
  plugins: {
    legend: {
      labels: {
        color: "#fff"
      }
    }
  },
  scales: {
    x: {
      ticks: { color: "#cbd5f5" },
      grid: { color: "rgba(255,255,255,0.1)" }
    },
    y: {
      ticks: { color: "#cbd5f5" },
      grid: { color: "rgba(255,255,255,0.1)" }
    }
  }
};

  return (
    <div style={{ width: "600px" }}>
      <Bar data={chartData} options={options} />
    </div>
  );
}

export default ChartView; // 🔥 VERY IMPORTANT