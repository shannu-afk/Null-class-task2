import React from "react";
import "./AssetSelector.css";

export default function AssetSelector({ selectedAssets, onToggle }) {
  const assets = [
    "Stocks",
    "Crypto",
    "Bonds",
    "Gold",
    "RealEstate",
    "Commodities",
    "Forex",
  ];

  return (
    <div className="selector-card">
      <h3>Select Assets</h3>

      {assets.map((asset) => (
        <label key={asset} className="checkbox-wrapper">
          <input
            type="checkbox"
            checked={selectedAssets.includes(asset)}
            onChange={() => onToggle(asset)}
          />
          <span className="checkmark"></span>
          {asset}
        </label>
      ))}
    </div>
  );
}
