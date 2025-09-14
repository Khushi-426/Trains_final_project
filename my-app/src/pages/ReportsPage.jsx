import React, { useState } from "react";
import Navbar from "../components/common/Navbar";
import Sidebar from "../components/common/Sidebar";
import Footer from "../components/common/Footer";

import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  BarChart, Bar,
} from "recharts";

import { CSVLink } from "react-csv";

// Mock data for AI-based system performance KPIs for different time intervals
const timeIntervals = ["Last 24 Hours", "Last 7 Days", "Last 30 Days"];

const sampleKPIs = {
  "Last 24 Hours": {
    punctuality: 92,
    avgDelay: 2.5,
    throughput: 130,
    utilization: 78,
    delayTrendData: [
      { time: "00:00", delay: 3 },
      { time: "04:00", delay: 2 },
      { time: "08:00", delay: 2 },
      { time: "12:00", delay: 1 },
      { time: "16:00", delay: 3 },
      { time: "20:00", delay: 4 },
      { time: "24:00", delay: 3 },
    ],
    throughputTrendData: [
      { time: "00:00", trains: 10 },
      { time: "04:00", trains: 15 },
      { time: "08:00", trains: 20 },
      { time: "12:00", trains: 22 },
      { time: "16:00", trains: 18 },
      { time: "20:00", trains: 14 },
      { time: "24:00", trains: 13 },
    ],
  },
  // Add similar data for other intervals...
  "Last 7 Days": {
    punctuality: 89,
    avgDelay: 3.0,
    throughput: 128,
    utilization: 80,
    delayTrendData: [
      { time: "Day 1", delay: 3 },
      { time: "Day 2", delay: 2 },
      { time: "Day 3", delay: 2 },
      { time: "Day 4", delay: 1 },
      { time: "Day 5", delay: 3 },
      { time: "Day 6", delay: 4 },
      { time: "Day 7", delay: 3 },
    ],
    throughputTrendData: [
      { time: "Day 1", trains: 110 },
      { time: "Day 2", trains: 115 },
      { time: "Day 3", trains: 120 },
      { time: "Day 4", trains: 122 },
      { time: "Day 5", trains: 118 },
      { time: "Day 6", trains: 114 },
      { time: "Day 7", trains: 113 },
    ],
  },
  "Last 30 Days": {
    punctuality: 90,
    avgDelay: 2.8,
    throughput: 135,
    utilization: 75,
    delayTrendData: Array.from({ length: 30 }, (_, i) => ({ time: `Day ${i + 1}`, delay: Math.round(Math.random() * 4) })),
    throughputTrendData: Array.from({ length: 30 }, (_, i) => ({ time: `Day ${i + 1}`, trains: 100 + Math.round(Math.random() * 30) })),
  },
};

const ReportsPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedInterval, setSelectedInterval] = useState(timeIntervals[0]);

  const kpiData = sampleKPIs[selectedInterval];

  // Prepare CSV export data
  const csvData = [
    ["KPI", "Value"],
    ["Punctuality (%)", kpiData.punctuality],
    ["Average Delay (min)", kpiData.avgDelay],
    ["Throughput (trains/hr)", kpiData.throughput],
    ["Line Utilization (%)", kpiData.utilization],
  ];

  return (
    <div className="min-h-screen w-full flex flex-col bg-gradient-to-br from-blue-100 via-blue-50 to-blue-200">
      <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        <main className="flex-1 p-8 overflow-auto max-w-7xl mx-auto text-blue-800">
          <h2 className="text-3xl font-semibold mb-6">AI System Performance Reports</h2>

          {/* Select Time Interval */}
          <div className="mb-6">
            <label htmlFor="interval" className="block mb-2 font-semibold text-blue-700">
              Select Time Interval:
            </label>
            <select
              id="interval"
              value={selectedInterval}
              onChange={(e) => setSelectedInterval(e.target.value)}
              className="p-2 rounded border border-blue-300 bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              {timeIntervals.map((interval) => (
                <option key={interval} value={interval}>
                  {interval}
                </option>
              ))}
            </select>
          </div>

          {/* KPI Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
            <div className="bg-white rounded-lg shadow p-5 text-center">
              <h3 className="text-xl font-semibold text-blue-700 mb-2">Punctuality</h3>
              <p className="text-3xl font-bold text-green-600">{kpiData.punctuality}%</p>
            </div>
            <div className="bg-white rounded-lg shadow p-5 text-center">
              <h3 className="text-xl font-semibold text-blue-700 mb-2">Average Delay</h3>
              <p className="text-3xl font-bold text-red-600">{kpiData.avgDelay} min</p>
            </div>
            <div className="bg-white rounded-lg shadow p-5 text-center">
              <h3 className="text-xl font-semibold text-blue-700 mb-2">Throughput</h3>
              <p className="text-3xl font-bold text-blue-600">{kpiData.throughput} trains/hr</p>
            </div>
            <div className="bg-white rounded-lg shadow p-5 text-center">
              <h3 className="text-xl font-semibold text-blue-700 mb-2">Line Utilization</h3>
              <p className="text-3xl font-bold text-purple-600">{kpiData.utilization}%</p>
            </div>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold mb-4 text-blue-700">Delay Trend</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={kpiData.delayTrendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="delay" stroke="#ef4444" name="Delay (min)" />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold mb-4 text-blue-700">Throughput Trend</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={kpiData.throughputTrendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="trains" fill="#3b82f6" name="Trains/hr" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Export CSV */}
          <div className="mb-8">
            <CSVLink
              data={csvData}
              filename={`ai_performance_report_${selectedInterval.replace(/\s/g, "_").toLowerCase()}.csv`}
              className="inline-block bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold transition"
            >
              Download Summary CSV
            </CSVLink>
          </div>

        </main>
      </div>
      <Footer />
    </div>
  );
};

export default ReportsPage;

