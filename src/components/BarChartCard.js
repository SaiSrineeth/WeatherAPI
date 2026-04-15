import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function BarChartCard({ temperature }) {
  const data = {
    labels: ["Temperature (°C)"],
    datasets: [
      {
        label: "Temperature",
        data: [temperature],
        backgroundColor: "rgba(255, 99, 132, 0.6)",
      },
    ],
  };

  return (
    <div className="card">
      <h3>🌡 Temperature</h3>
      <Bar data={data} />
    </div>
  );
}

export default BarChartCard;
