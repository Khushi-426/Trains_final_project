// src/components/simulation/RunButton.jsx
import React from "react";

const RunButton = ({ onClick, disabled }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`px-10 py-2 rounded-lg font-semibold transition focus:outline-none focus:ring-2 focus:ring-blue-400 ${
      disabled
        ? "bg-blue-200 text-blue-400 cursor-not-allowed"
        : "bg-blue-500 hover:bg-blue-600 text-white"
    }`}
  >
    Run Simulation
  </button>
);

export default RunButton;
