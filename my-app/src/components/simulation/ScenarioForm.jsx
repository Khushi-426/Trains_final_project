// src/components/simulation/ScenarioForm.jsx
import React, { useState, useEffect } from "react";

const ScenarioForm = ({ onSubmit }) => {
  const [form, setForm] = useState({
    disruptionType: "",
    trainId: "",
    delayMinutes: "",
    trackClosureSection: "",
    rerouteDetails: "",
    holdDuration: "",
    platformChange: "",
  });

  // Enable submit button only if required fields for each disruptionType are valid
  const isValid = () => {
    if (form.disruptionType === "delay") {
      return form.trainId.trim() !== "" && Number(form.delayMinutes) > 0;
    }
    if (form.disruptionType === "trackClosure") {
      return form.trackClosureSection.trim() !== "";
    }
    if (form.disruptionType === "reroute") {
      return form.rerouteDetails.trim() !== "";
    }
    if (form.disruptionType === "platformChange") {
      return form.platformChange.trim() !== "" && form.trainId.trim() !== "";
    }
    return false;
  };

  // Reset irrelevant fields on disruption type change
  useEffect(() => {
    setForm((f) => ({
      disruptionType: f.disruptionType,
      trainId: "",
      delayMinutes: "",
      trackClosureSection: "",
      rerouteDetails: "",
      holdDuration: "",
      platformChange: "",
    }));
  }, [form.disruptionType]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isValid()) {
      onSubmit(form);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-xl mx-auto">
      <div>
        <label className="block mb-1 text-blue-600 font-semibold">Disruption Type</label>
        <select
          name="disruptionType"
          value={form.disruptionType}
          onChange={handleChange}
          required
          className="w-full rounded-lg border border-blue-300 bg-blue-50 p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="">Select disruption type</option>
          <option value="delay">Train Delay</option>
          <option value="trackClosure">Track Closure</option>
          <option value="reroute">Reroute</option>
          <option value="platformChange">Platform Change</option>
        </select>
      </div>

      {/* Conditional Fields */}

      {form.disruptionType === "delay" && (
        <>
          <div>
            <label className="block mb-1 text-blue-600 font-semibold">Train ID</label>
            <input
              name="trainId"
              type="text"
              value={form.trainId}
              onChange={handleChange}
              placeholder="Enter train ID"
              required
              className="w-full rounded-lg border border-blue-300 bg-blue-50 p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
          <div>
            <label className="block mb-1 text-blue-600 font-semibold">Delay (minutes)</label>
            <input
              name="delayMinutes"
              type="number"
              min="1"
              value={form.delayMinutes}
              onChange={handleChange}
              placeholder="Minutes of delay"
              required
              className="w-full rounded-lg border border-blue-300 bg-blue-50 p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
        </>
      )}

      {form.disruptionType === "trackClosure" && (
        <div>
          <label className="block mb-1 text-blue-600 font-semibold">Track/Section Closure</label>
          <input
            name="trackClosureSection"
            type="text"
            value={form.trackClosureSection}
            onChange={handleChange}
            placeholder="Enter track or section affected"
            required
            className="w-full rounded-lg border border-blue-300 bg-blue-50 p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>
      )}

      {form.disruptionType === "reroute" && (
        <div>
          <label className="block mb-1 text-blue-600 font-semibold">Reroute Details</label>
          <textarea
            name="rerouteDetails"
            value={form.rerouteDetails}
            onChange={handleChange}
            placeholder="Describe rerouting instructions"
            required
            rows={4}
            className="w-full rounded-lg border border-blue-300 bg-blue-50 p-2 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
          />
        </div>
      )}

      {form.disruptionType === "platformChange" && (
        <>
          <div>
            <label className="block mb-1 text-blue-600 font-semibold">Train ID</label>
            <input
              name="trainId"
              type="text"
              value={form.trainId}
              onChange={handleChange}
              placeholder="Enter train ID"
              required
              className="w-full rounded-lg border border-blue-300 bg-blue-50 p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
          <div>
            <label className="block mb-1 text-blue-600 font-semibold">New Platform</label>
            <input
              name="platformChange"
              type="text"
              value={form.platformChange}
              onChange={handleChange}
              placeholder="Enter new platform number"
              required
              className="w-full rounded-lg border border-blue-300 bg-blue-50 p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
        </>
      )}

      <button
        type="submit"
        disabled={!isValid()}
        className={`w-full py-2 rounded-lg font-semibold transition focus:outline-none focus:ring-2 focus:ring-blue-400 ${
          isValid()
            ? "bg-blue-400 text-white hover:bg-blue-500"
            : "bg-blue-200 text-blue-400 cursor-not-allowed"
        }`}
      >
        Save Scenario
      </button>
    </form>
  );
};

export default ScenarioForm;
