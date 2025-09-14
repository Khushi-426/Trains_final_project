import React, { useState, useEffect } from "react";

const RecommendationsPanel = () => {
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    fetch("/api/recommendations")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setRecommendations(data.recommendations);
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setRecommendations([]);
      });
  }, []);

  const handleDecision = (id, decision) => {
    alert(`Recommendation ${id} ${decision}`);
    // Optionally send user decision to backend here
  };

  const RecommendationCard = ({ rec }) => {
    const isReroute = rec.action.toLowerCase().startsWith("reroute");

    return (
      <div
        className={`mb-5 p-5 rounded-xl border ${
          isReroute ? "border-purple-400 bg-purple-50" : "border-blue-100 bg-white"
        } shadow hover:shadow-md transition`}
      >
        <p className="font-semibold text-blue-800 text-lg mb-1">{rec.action}</p>
        <p className="text-sm text-blue-700 mb-2">{rec.justification}</p>
        <p className="text-xs text-blue-500 mb-4">
          <span className="font-semibold">Affected Trains: </span>
          {rec.affectedTrains.join(", ")}
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => handleDecision(rec.id, "Accepted")}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium transition"
          >
            Accept
          </button>
          <button
            onClick={() => handleDecision(rec.id, "Rejected")}
            className="flex-1 bg-yellow-100 hover:bg-yellow-200 text-yellow-800 py-2 rounded-lg font-medium transition"
          >
            Reject
          </button>
          <button
            onClick={() => handleDecision(rec.id, "Overridden")}
            className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 rounded-lg font-medium transition"
          >
            Override
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg max-h-[520px] overflow-auto flex flex-col border border-blue-100">
      <h3 className="text-xl font-semibold text-blue-700 mb-6 text-center">Recommendations</h3>

      {recommendations.length === 0 ? (
        <p className="text-center text-sm text-gray-400 italic">No recommendations available</p>
      ) : (
        recommendations.map((rec) => <RecommendationCard key={rec.id} rec={rec} />)
      )}
    </div>
  );
};

export default RecommendationsPanel;
