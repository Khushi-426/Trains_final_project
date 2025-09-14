// src/components/common/Navbar.jsx
import React from "react";

const Navbar = ({ sidebarOpen, setSidebarOpen }) => (
  <nav className="flex items-center justify-between px-6 py-4 bg-blue-900 shadow text-blue-100">
    <div className="flex items-center space-x-4">
      <button
        className="md:hidden p-2 rounded hover:bg-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
        aria-label="Toggle sidebar"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        {/* Hamburger icon */}
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
      <div className="font-bold text-xl tracking-wide select-none">Railway Dashboard</div>
    </div>
    <div className="hidden md:flex space-x-4">
      <button className="bg-blue-400 text-white px-3 py-1 rounded hover:bg-blue-500 transition font-medium">
        Profile
      </button>
      <button className="bg-white text-blue-400 px-3 py-1 rounded border border-blue-400 hover:bg-blue-50 transition font-medium">
        Logout
      </button>
    </div>
  </nav>
);

export default Navbar;
