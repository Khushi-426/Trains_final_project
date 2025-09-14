// src/pages/LoginPage.jsx
import React, { useState } from "react";

const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // Simple handler, replace with API integration
  const handleSubmit = (e) => {
    e.preventDefault();
    // Implement JWT logic here (API call)
    alert("Login submitted!\nUsername: " + username);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-blue-50 to-blue-200">
      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-8">
        <h2 className="text-2xl font-semibold text-blue-700 mb-2 text-center">
          Railway Control System
        </h2>
        <p className="mb-8 text-center text-blue-500 text-sm">
          Official Login
        </p>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-blue-600 mb-1">Username</label>
            <input
              className="w-full px-4 py-2 rounded-lg border border-blue-200 bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-300"
              type="text"
              value={username}
              onChange={e => setUsername(e.target.value)}
              required
              placeholder="Enter username"
            />
          </div>
          <div>
            <label className="block text-blue-600 mb-1">Password</label>
            <input
              className="w-full px-4 py-2 rounded-lg border border-blue-200 bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-300"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              placeholder="Enter password"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-400 hover:bg-blue-500 text-white font-semibold py-2 rounded-lg transition duration-150 focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            Sign In
          </button>
          <div className="text-center pt-2">
            <a className="text-blue-500 hover:underline text-sm" href="/register">
              New user? Register here
            </a>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
