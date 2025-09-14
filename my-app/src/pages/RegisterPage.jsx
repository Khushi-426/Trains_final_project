// src/pages/RegisterPage.jsx
import React, { useState } from "react";

const RegisterPage = () => {
  const [form, setForm] = useState({
    username: "",
    password: "",
    role: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Replace with backend call
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Register submitted!\n" + JSON.stringify(form, null, 2));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-blue-50 to-blue-200">
      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-8">
        <h2 className="text-2xl font-semibold text-blue-700 mb-2 text-center">
          Create Account
        </h2>
        <p className="mb-8 text-center text-blue-500 text-sm">
          Register to use the Railway Control dashboard
        </p>
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="block text-blue-600 mb-1">Username</label>
            <input
              className="w-full px-4 py-2 rounded-lg border border-blue-200 bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-300"
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              required
              placeholder="Choose username"
            />
          </div>
          <div>
            <label className="block text-blue-600 mb-1">Password</label>
            <input
              className="w-full px-4 py-2 rounded-lg border border-blue-200 bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-300"
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              placeholder="Set password"
            />
          </div>
          <div>
            <label className="block text-blue-600 mb-1">Role</label>
            <select
              className="w-full px-4 py-2 rounded-lg border border-blue-200 bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-300"
              name="role"
              value={form.role}
              onChange={handleChange}
              required
            >
              <option value="">Select role</option>
              <option value="controller">Controller</option>
              <option value="supervisor">Supervisor</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <button
            type="submit"
            className="w-full bg-blue-400 hover:bg-blue-500 text-white font-semibold py-2 rounded-lg transition duration-150 focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            Register
          </button>
          <div className="text-center pt-2">
            <a className="text-blue-500 hover:underline text-sm" href="/login">
              Already have an account? Login here
            </a>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
