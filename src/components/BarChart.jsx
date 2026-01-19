import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

// Register the components Chart.js needs
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const GoldRate = [
  { month: "Jan", rate_2025: 75000, rate_2026: 138000 },
  { month: "Feb", rate_2025: 85300, rate_2026: 140000 },
  { month: "Mar", rate_2025: 87550, rate_2026: 142000 },
  { month: "Apr", rate_2025: 102170, rate_2026: 145000 },
  { month: "May", rate_2025: 101000, rate_2026: 148000 },
  { month: "Jun", rate_2025: 100500, rate_2026: 150000 },
  { month: "Jul", rate_2025: 100110, rate_2026: 153000 },
];

export default function BarChart() {
  // Data for bar
  const data = {
    // Extract months from your array for the X-axis labels
    labels: GoldRate.map((item) => item.month),
    datasets: [
      {
        label: "Gold Rate 2025",
        data: GoldRate.map((item) => item.rate_2025), // [2025,upto 12]
        backgroundColor: "rgba(255, 205, 86, 0.6)", // Gold color
        borderColor: "rgb(255, 205, 86)",
        borderWidth: 1,
      },
      {
        label: "Gold Rate 2026 (Forecast)",
        data: GoldRate.map((item) => item.rate_2026), // [2026, upto 12]
        backgroundColor: "rgba(54, 162, 235, 0.6)", // Blue color
        borderColor: "rgb(54, 162, 235)",
        borderWidth: 1,
      },
    ],
  };

  // Chart config
  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "Gold Rate Comparison: 2025 vs 2026" },
    },
  };

  return <Bar options={options} data={data} />;
}
