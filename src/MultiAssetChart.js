import React from "react";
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
import { Line } from "react-chartjs-2";

// Register components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

// Utility function to generate random datasets
const generateRandomData = () => {
  return Array.from({ length: 12 }, () =>
    Math.floor(Math.random() * (100 - 40 + 1)) + 40
  );
};

// Asset dataset list
const assetOptions = {
  Stocks: { color: "red" },
  Crypto: { color: "blue" },
  Bonds: { color: "green" },
  Gold: { color: "orange" },
  RealEstate: { color: "purple" },
  Commodities: { color: "brown" },
  Forex: { color: "teal" }
};

export default function MultiAssetChart({ selectedAssets }) {
  const labels = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];

  // Build datasets dynamically based on selectedAssets
  const datasets = selectedAssets.map((asset) => ({
    label: asset,
    data: generateRandomData(),
    borderColor: assetOptions[asset].color,
    backgroundColor: assetOptions[asset].color + "55",
    borderWidth: 2,
    tension: 0.4,
    fill: true,
  }));

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          usePointStyle: true,
          padding: 20,
          font: {
            size: 14,
            weight: '500'
          }
        }
      },
      title: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: 'white',
        bodyColor: 'white',
        borderColor: '#667eea',
        borderWidth: 1,
        cornerRadius: 8,
        displayColors: true,
      }
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: {
            size: 12,
          }
        }
      },
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.1)',
        },
        ticks: {
          font: {
            size: 12,
          },
          callback: function(value) {
            return '$' + value;
          }
        }
      },
    },
    interaction: {
      intersect: false,
      mode: 'index',
    },
  };

  return (
    <div style={{ width: "100%", height: "100%", minHeight: "400px" }}>
      <Line
        data={{
          labels,
          datasets,
        }}
        options={options}
      />
    </div>
  );
}
