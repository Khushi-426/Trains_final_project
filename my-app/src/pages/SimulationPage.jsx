// src/pages/SimulationPage.jsx
import React, { useState } from "react";
import Navbar from "../components/common/Navbar";
import Sidebar from "../components/common/Sidebar";
import Footer from "../components/common/Footer";
import ScenarioForm from "../components/simulation/ScenarioForm";
import RunButton from "../components/simulation/RunButton";
import SimulationResults from "../components/simulation/SimulationResults";

const SimulationPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [scenario, setScenario] = useState(null);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleScenarioSubmit = (formData) => {
    setScenario(formData);
  };

  const runSimulation = () => {
    if (!scenario) return;
    setLoading(true);
    setResults(null);

    // Simulate async backend call, replace with real API call
    setTimeout(() => {
      setResults({
        summary: `Processed disruption: ${scenario.disruptionType}`,
        delayImpact: scenario.disruptionType === "delay"
          ? `Estimated average delay: ${scenario.delayMinutes} minutes on train ${scenario.trainId}`
          : scenario.disruptionType === "trackClosure"
          ? "Track closed, rerouting trains and assessing impact"
          : "Scenario processed",
        reoptimizedRecommendations: [
          "Reschedule Train 12 via alternate track B",
          "Hold Train 17 for 5 minutes at Station C",
          "Allocate platform 3 for Train 23",
        ],
        notes:
          "Recommendations are generated using AI-based optimization respecting all constraints and priorities.",
      });
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen w-full flex flex-col bg-gradient-to-br from-blue-100 via-blue-50 to-blue-200">
      <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        <main className="flex-1 p-6 overflow-auto max-w-4xl mx-auto">
          <h2 className="text-2xl font-semibold text-blue-700 mb-6 text-center">
            What-if Scenario Simulation
          </h2>

          <ScenarioForm onSubmit={handleScenarioSubmit} />

          <div className="flex justify-center my-6">
            <RunButton onClick={runSimulation} disabled={loading || !scenario} />
          </div>

          <SimulationResults results={results} loading={loading} />
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default SimulationPage;
