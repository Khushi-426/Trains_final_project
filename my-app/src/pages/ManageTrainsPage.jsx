// src/pages/ManageTrainsPage.jsx
import React, { useState } from "react";
import Navbar from "../components/common/Navbar";
import Sidebar from "../components/common/Sidebar";
import Footer from "../components/common/Footer";

const defaultTrains = [
  {
    id: 1,
    trainNumber: "101A",
    name: "Express Alpha",
    platform: "1",
    status: "On Time",
  },
  {
    id: 2,
    trainNumber: "202B",
    name: "Local Beta",
    platform: "3",
    status: "Delayed",
  },
  {
    id: 3,
    trainNumber: "303C",
    name: "Rapid Gamma",
    platform: "2",
    status: "On Time",
  },
  // Add more sample trains here
];

const ManageTrainsPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [trains, setTrains] = useState(defaultTrains);
  const [searchText, setSearchText] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ trainNumber: "", name: "", platform: "", status: "On Time" });
  const [notification, setNotification] = useState("");

  // Search filter
  const filteredTrains = trains.filter(
    (t) =>
      t.trainNumber.toLowerCase().includes(searchText.toLowerCase()) ||
      t.name.toLowerCase().includes(searchText.toLowerCase())
  );

  // Handle form changes for adding or editing
  const handleFormChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add new train
  const addTrain = (e) => {
    e.preventDefault();
    if (!form.trainNumber || !form.name || !form.platform) {
      setNotification("Please fill all fields to add a train.");
      setTimeout(() => setNotification(""), 3000);
      return;
    }
    setTrains([
      ...trains,
      {
        id: Date.now(),
        trainNumber: form.trainNumber,
        name: form.name,
        platform: form.platform,
        status: form.status,
      },
    ]);
    setForm({ trainNumber: "", name: "", platform: "", status: "On Time" });
    setNotification("Train added successfully!");
    setTimeout(() => setNotification(""), 3000);
  };

  // Start editing a train row
  const startEditing = (id) => {
    const train = trains.find((t) => t.id === id);
    setForm({ ...train });
    setEditingId(id);
    setNotification("");
  };

  // Save edited train
  const saveEdit = (e) => {
    e.preventDefault();
    setTrains(
      trains.map((t) => (t.id === editingId ? { ...t, ...form } : t))
    );
    setEditingId(null);
    setForm({ trainNumber: "", name: "", platform: "", status: "On Time" });
    setNotification("Train updated successfully!");
    setTimeout(() => setNotification(""), 3000);
  };

  // Cancel edit
  const cancelEdit = () => {
    setEditingId(null);
    setForm({ trainNumber: "", name: "", platform: "", status: "On Time" });
    setNotification("");
  };

  // Delete train record
  const deleteTrain = (id) => {
    if (
      window.confirm("Are you sure you want to delete this train record?")
    ) {
      setTrains(trains.filter((t) => t.id !== id));
      setNotification("Train deleted.");
      setTimeout(() => setNotification(""), 3000);
      if (id === editingId) cancelEdit();
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col bg-gradient-to-br from-blue-100 via-blue-50 to-blue-200">
      <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        <main className="flex-1 p-8 overflow-auto max-w-7xl mx-auto">
          <h2 className="text-3xl font-semibold mb-6 text-blue-900">Manage Trains</h2>

          {notification && (
            <div className="mb-4 p-3 bg-blue-200 text-blue-800 rounded-lg font-medium max-w-md">
              {notification}
            </div>
          )}

          {/* Search box */}
          <input
            type="text"
            placeholder="Search trains by number or name..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="mb-6 w-full max-w-md p-3 rounded-lg border border-blue-300 bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          {/* Add new train form */}
          <form
            onSubmit={editingId ? saveEdit : addTrain}
            className="mb-8 bg-white p-6 rounded-xl shadow space-y-4"
          >
            <h3 className="text-xl font-semibold text-blue-700">
              {editingId ? "Edit Train" : "Add New Train"}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <input
                name="trainNumber"
                type="text"
                placeholder="Train Number"
                value={form.trainNumber}
                onChange={handleFormChange}
                required
                className="rounded-lg border border-blue-300 bg-blue-50 p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                name="name"
                type="text"
                placeholder="Train Name"
                value={form.name}
                onChange={handleFormChange}
                required
                className="rounded-lg border border-blue-300 bg-blue-50 p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                name="platform"
                type="text"
                placeholder="Platform"
                value={form.platform}
                onChange={handleFormChange}
                required
                className="rounded-lg border border-blue-300 bg-blue-50 p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <select
                name="status"
                value={form.status}
                onChange={handleFormChange}
                className="rounded-lg border border-blue-300 bg-blue-50 p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                <option>On Time</option>
                <option>Delayed</option>
                <option>Cancelled</option>
              </select>
            </div>
            <div className="flex gap-4 justify-end">
              {editingId && (
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="px-4 py-2 rounded-lg border border-blue-300 text-blue-600 hover:bg-blue-100 transition"
                >
                  Cancel
                </button>
              )}
              <button
                type="submit"
                className="px-6 py-2 rounded-lg bg-blue-400 text-white font-semibold hover:bg-blue-500 transition"
              >
                {editingId ? "Save Changes" : "Add Train"}
              </button>
            </div>
          </form>

          {/* Trains Table */}
          <div className="overflow-x-auto bg-white rounded-xl shadow">
            <table className="w-full table-auto text-left border-collapse border border-blue-200">
              <thead>
                <tr className="bg-blue-100 text-blue-700">
                  <th className="border border-blue-300 px-4 py-2">Train Number</th>
                  <th className="border border-blue-300 px-4 py-2">Name</th>
                  <th className="border border-blue-300 px-4 py-2">Platform</th>
                  <th className="border border-blue-300 px-4 py-2">Status</th>
                  <th className="border border-blue-300 px-4 py-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredTrains.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-4 text-center text-blue-500">
                      No trains found.
                    </td>
                  </tr>
                ) : (
                  filteredTrains.map(({ id, trainNumber, name, platform, status }) => (
                    <tr
                      key={id}
                      className="odd:bg-blue-50 even:bg-blue-100 hover:bg-blue-200 transition"
                    >
                      <td className="border border-blue-300 px-4 py-2">{trainNumber}</td>
                      <td className="border border-blue-300 px-4 py-2">{name}</td>
                      <td className="border border-blue-300 px-4 py-2">{platform}</td>
                      <td className="border border-blue-300 px-4 py-2">{status}</td>
                      <td className="border border-blue-300 px-4 py-2 space-x-2">
                        <button
                          onClick={() => startEditing(id)}
                          className="text-blue-600 hover:underline"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => deleteTrain(id)}
                          className="text-red-600 hover:underline"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default ManageTrainsPage;
