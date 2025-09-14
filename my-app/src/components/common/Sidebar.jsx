// src/components/common/Sidebar.jsx
import React from "react";
import { Link } from "react-router-dom";

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-30 z-40 md:hidden transition-opacity ${
          sidebarOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setSidebarOpen(false)}
        aria-hidden={sidebarOpen ? "false" : "true"}
      />

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 w-56 bg-blue-50 text-blue-800 pt-8 px-4 shadow-lg z-50 transform transition-transform ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 md:static md:flex md:flex-col md:h-auto`}
        aria-hidden={sidebarOpen ? "false" : "true"}
      >
        <div className="mb-8 font-bold text-xl pl-2 select-none">Menu</div>
        <nav className="flex flex-col gap-4">
          <Link
            to="/dashboard"
            className="hover:bg-blue-200 rounded px-3 py-2 transition"
            onClick={() => setSidebarOpen(false)}
          >
            Dashboard
          </Link>
          <Link
            to="/simulation"
            className="hover:bg-blue-200 rounded px-3 py-2 transition"
            onClick={() => setSidebarOpen(false)}
          >
            Simulations
          </Link>
          <Link
            to="/manage-trains"
            className="hover:bg-blue-200 rounded px-3 py-2 transition"
            onClick={() => setSidebarOpen(false)}
          >
            Manage Trains
          </Link>
          <Link
            to="/reports"
            className="hover:bg-blue-200 rounded px-3 py-2 transition"
            onClick={() => setSidebarOpen(false)}
          >
            Reports
          </Link>
          <Link
            to="/settings"
            className="hover:bg-blue-200 rounded px-3 py-2 transition"
            onClick={() => setSidebarOpen(false)}
          >
            Settings
          </Link>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
