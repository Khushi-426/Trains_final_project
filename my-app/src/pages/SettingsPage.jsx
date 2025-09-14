// src/pages/SettingsPage.jsx
import React, { useState } from "react";
import Navbar from "../components/common/Navbar";
import Sidebar from "../components/common/Sidebar";
import Footer from "../components/common/Footer";

const SettingsPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Example settings state
  const [settings, setSettings] = useState({
    notifications: true,
    theme: "blue-pastel",
    autoScheduleUpdate: true,
    passwordChange: "",
    confirmNewPassword: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSettings((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (settings.passwordChange && settings.passwordChange !== settings.confirmNewPassword) {
      setMessage("Password and confirmation do not match.");
      return;
    }
    // Save settings logic here (API call)
    setMessage("Settings saved successfully.");
  };

  return (
    <div className="min-h-screen w-full flex flex-col bg-gradient-to-br from-blue-100 via-blue-50 to-blue-200">
      <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        <main className="flex-1 p-8 overflow-auto max-w-4xl mx-auto text-blue-800">
          <h2 className="text-3xl font-semibold mb-6">System Settings</h2>
          {message && (
            <div className="mb-6 p-3 bg-blue-200 text-blue-800 rounded-lg font-semibold">
              {message}
            </div>
          )}
          <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-6 space-y-6">
            {/* Notifications */}
            <div>
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  name="notifications"
                  checked={settings.notifications}
                  onChange={handleChange}
                  className="h-5 w-5 rounded border-blue-300 text-blue-500 focus:ring-blue-400"
                />
                <span className="font-medium text-blue-700">Enable Notifications</span>
              </label>
              <p className="text-sm text-blue-600 mt-1">Receive alerts about train operations and delays.</p>
            </div>

            {/* Theme selection */}
            <div>
              <label className="block text-blue-700 font-semibold mb-2" htmlFor="theme">
                Select Theme
              </label>
              <select
                id="theme"
                name="theme"
                value={settings.theme}
                onChange={handleChange}
                className="w-full p-2 rounded-lg border border-blue-300 bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                <option value="blue-pastel">Blue Pastel (Default)</option>
                <option value="dark">Dark Mode</option>
                <option value="light">Light Mode</option>
              </select>
            </div>

            {/* Auto Schedule Update */}
            <div>
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  name="autoScheduleUpdate"
                  checked={settings.autoScheduleUpdate}
                  onChange={handleChange}
                  className="h-5 w-5 rounded border-blue-300 text-blue-500 focus:ring-blue-400"
                />
                <span className="font-medium text-blue-700">Automatic Schedule Update</span>
              </label>
              <p className="text-sm text-blue-600 mt-1">
                Automatically update train schedules based on latest disruptions.
              </p>
            </div>

            {/* Change Password */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="passwordChange" className="block text-blue-700 font-semibold mb-2">
                  New Password
                </label>
                <input
                  id="passwordChange"
                  type="password"
                  name="passwordChange"
                  value={settings.passwordChange}
                  onChange={handleChange}
                  placeholder="Enter new password"
                  className="w-full p-2 rounded-lg border border-blue-300 bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
              <div>
                <label htmlFor="confirmNewPassword" className="block text-blue-700 font-semibold mb-2">
                  Confirm New Password
                </label>
                <input
                  id="confirmNewPassword"
                  type="password"
                  name="confirmNewPassword"
                  value={settings.confirmNewPassword}
                  onChange={handleChange}
                  placeholder="Confirm new password"
                  className="w-full p-2 rounded-lg border border-blue-300 bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
            </div>

            <button
              type="submit"
              className="bg-blue-400 hover:bg-blue-500 text-white font-semibold py-3 rounded-lg w-full transition focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              Save Settings
            </button>
          </form>
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default SettingsPage;
