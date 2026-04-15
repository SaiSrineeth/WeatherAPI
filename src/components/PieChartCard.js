import React from "react";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

function PieChartCard({ windSpeed }) {
  const data = {
    labels: ["Wind Speed", "Remaining"],
    datasets: [
      {
        data: [windSpeed, 20 - windSpeed],
        backgroundColor: ["#36A2EB", "#FFCE56"],
      },
    ],
  };

  return (
    <div className="card">
      <h3>🌬 Wind Speed</h3>
      <Pie data={data} />
    </div>
  );
}

export default PieChartCard;
