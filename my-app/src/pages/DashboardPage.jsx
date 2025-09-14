// src/pages/DashboardPage.jsx
import React, { useState, useEffect } from "react";
import Navbar from "../components/common/Navbar";
import Sidebar from "../components/common/Sidebar";
import TrainMap from "../components/dashboard/TrainMap";
import RecommendationsPanel from "../components/dashboard/RecommendationsPanel";
import KPIsPanel from "../components/dashboard/KPIsPanel";
import SchedulePanel from "../components/dashboard/SchedulePanel";
import AuditTrailPanel from "../components/dashboard/AuditTrailPanel";
import Footer from "../components/common/Footer";

const DashboardPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [auditLogs, setAuditLogs] = useState([]);

  useEffect(() => {
    setAuditLogs([
      {
        timestamp: Date.now() - 60000,
        user: "Controller1",
        action: "Accepted recommendation to delay Train 12 by 5 min",
        details: "To avoid track conflict during maintenance",
      },
      {
        timestamp: Date.now() - 120000,
        user: "Controller2",
        action: "Overrode recommendation to hold Train 17",
        details: "Prioritized punctuality for express service",
      },
      
    ]);
  }, []);

  return (
    <div className="min-h-screen w-full flex flex-col bg-gradient-to-br from-blue-100 via-blue-50 to-blue-200">
      <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

        <main className="flex-1 p-8 overflow-auto max-w-[1400px] mx-auto space-y-12">
          {/* KPIs Panel - centered and uniform width */}
          <div className="max-w-5xl mx-auto">
            <KPIsPanel />
          </div>

          {/* Train Map and Recommendations - equal height grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
            <div className="flex flex-col h-full">
              <TrainMap />
            </div>
            <div className="flex flex-col h-full">
              <RecommendationsPanel />
            </div>
          </div>

          {/* Audit Trail and Schedule - equal width and height */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto">
            <div className="flex flex-col h-full">
              <AuditTrailPanel logs={auditLogs} />
            </div>
            <div className="flex flex-col h-full">
              <SchedulePanel />
            </div>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default DashboardPage;
