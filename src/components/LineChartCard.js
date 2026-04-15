import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

function LineChartCard({ humidity }) {
  const data = {
    labels: ["Humidity"],
    datasets: [
      {
        label: "Humidity %",
        data: [humidity],
        borderColor: "rgba(54, 162, 235, 1)",
        fill: false,
      },
    ],
  };

  return (
    <div className="card">
      <h3>💧 Humidity</h3>
      <Line data={data} />
    </div>
  );
}

export default LineChartCard;
