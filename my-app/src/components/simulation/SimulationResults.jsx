// src/components/simulation/SimulationResults.jsx
import React from "react";

const SimulationResults = ({ results, loading }) => {
  if (loading) {
    return (
      <p className="text-center text-blue-600 font-semibold mt-6 animate-pulse">
        Running simulation...
      </p>
    );
  }

  if (!results) {
    return null;
  }

  return (
    <div className="border border-blue-300 rounded-xl p-6 max-w-4xl mx-auto bg-blue-50">
      <h3 className="text-blue-700 font-bold text-lg mb-4 text-center">Simulation Results</h3>
      <p className="mb-4 text-blue-600 font-medium">{results.summary}</p>

      <p className="mb-4 text-blue-600">{results.delayImpact}</p>

      <div className="mb-4">
        <strong className="text-blue-700 underline">Re-optimized Recommendations:</strong>
        <ul className="list-disc list-inside text-blue-600 mt-2">
          {results.reoptimizedRecommendations.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </div>

      <p className="italic text-blue-500">{results.notes}</p>
    </div>
  );
};

export default SimulationResults;
