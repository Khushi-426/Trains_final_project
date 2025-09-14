import React, { useState, useEffect } from "react";

const KPIsPanel = () => {
  const [kpiData, setKpiData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/api/recommendations")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        // Assuming KPIs are inside data.kpis object
        if (data.kpis) {
          const formattedKpis = [
            {
              label: "Punctuality",
              value: `${data.kpis.punctuality.toFixed(2)}%`,
              status: getStatusFromPunctuality(data.kpis.punctuality),
            },
            {
              label: "Average Delay",
              value: `${data.kpis.average_delay.toFixed(2)} min`,
              status: getStatusFromDelay(data.kpis.average_delay),
            },
            {
              label: "Section Throughput",
              value: `${data.kpis.section_throughput} trains`,
              status: getStatusFromThroughput(data.kpis.section_throughput),
            },
            {
              label: "Track Utilization",
              value: `${data.kpis.track_utilization.toFixed(2)}%`,
              status: getStatusFromUtilization(data.kpis.track_utilization),
            },
          ];
          setKpiData(formattedKpis);
        } else {
          setKpiData(null);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch KPIs:", err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Status helper functions (same as before)
  const getStatusFromPunctuality = (value) => {
    if (value >= 90) return "good";
    if (value >= 75) return "moderate";
    return "poor";
  };

  const getStatusFromDelay = (value) => {
    if (value <= 2) return "good";
    if (value <= 5) return "moderate";
    return "poor";
  };

  const getStatusFromThroughput = (value) => {
    if (value >= 100) return "good";
    if (value >= 50) return "moderate";
    return "poor";
  };

  const getStatusFromUtilization = (value) => {
    if (value <= 75) return "good";
    if (value <= 90) return "moderate";
    return "poor";
  };

  const fallbackKpis = [
    { label: "Punctuality", value: "N/A", status: "poor" },
    { label: "Average Delay", value: "N/A", status: "poor" },
    { label: "Section Throughput", value: "N/A", status: "poor" },
    { label: "Track Utilization", value: "N/A", status: "poor" },
  ];

  const statusColors = {
    good: "bg-blue-100 text-blue-800",
    moderate: "bg-yellow-100 text-yellow-800",
    poor: "bg-red-100 text-red-800",
  };

  const displayData = !loading && !error && kpiData && kpiData.length > 0 ? kpiData : fallbackKpis;

  return (
    <div className="bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto border border-blue-100">
      <h3 className="text-center text-2xl font-bold text-blue-700 mb-8">Key Performance Indicators</h3>

      {loading && <p className="text-center text-gray-400 italic">Loading KPIs...</p>}

      {error && (
        <p className="text-center text-red-500 italic">
          Error loading KPIs: {error}
        </p>
      )}

      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {displayData.map((kpi, i) => (
            <div
              key={i}
              className="flex flex-col justify-center items-center bg-blue-50 rounded-xl p-6 shadow hover:shadow-md transition"
            >
              <span className="text-sm text-blue-600 font-medium tracking-wide uppercase mb-2">
                {kpi.label}
              </span>
              <span
                className={`text-lg font-bold px-4 py-1 rounded-full ${
                  statusColors[kpi.status] || statusColors.poor
                }`}
              >
                {kpi.value}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default KPIsPanel;
