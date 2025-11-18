import React, { useState } from "react";
import MultiAssetChart from "./MultiAssetChart";
import AssetSelector from "./components/AssetSelector";
import "./App.css";

export default function App() {
  const [selectedAssets, setSelectedAssets] = useState([
    "Stocks",
    "Crypto",
    "Bonds",
  ]);

  const handleToggle = (asset) => {
    setSelectedAssets((prev) =>
      prev.includes(asset)
        ? prev.filter((a) => a !== asset)
        : [...prev, asset]
    );
  };

  return (
    <div className="app-container">
      {/* Sidebar */}
      <div className="sidebar">
        <h2 className="logo">FINANCE<br />DASHBOARD</h2>
        <div className="menu">
          <p className="menu-item active">📊 Multi-Asset Chart</p>
          <p className="menu-item">📈 Analytics</p>
          <p className="menu-item">⚙ Settings</p>
        </div>
      </div>

      {/* Main content */}
      <div className="main-content">
        <div className="content-header">
          <div className="asset-selector-section">
            <AssetSelector selectedAssets={selectedAssets} onToggle={handleToggle} />
          </div>
          <div className="chart-section">
            <div className="chart-card">
              <h2 className="chart-title">Multi-Asset Performance</h2>
              <MultiAssetChart selectedAssets={selectedAssets} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
