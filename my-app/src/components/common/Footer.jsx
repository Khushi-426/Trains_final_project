// Footer.jsx
import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 shadow-inner py-4 px-6 flex justify-between items-center">
      {/* Left side */}
      <p className="text-sm text-gray-600">
        © {new Date().getFullYear()} Railway Control System. All rights reserved.
      </p>

      {/* Right side */}
      <div className="flex space-x-4 text-sm">
        <a href="/privacy" className="text-blue-600 hover:text-blue-800 transition">
          Privacy Policy
        </a>
        <a href="/terms" className="text-blue-600 hover:text-blue-800 transition">
          Terms of Service
        </a>
        <a href="/contact" className="text-blue-600 hover:text-blue-800 transition">
          Contact
        </a>
      </div>
    </footer>
  );
}
