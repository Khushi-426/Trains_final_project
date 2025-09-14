// src/components/dashboard/SchedulePanel.jsx
import React, { useState, useEffect, useRef } from "react";

const SchedulePanel = () => {
  const schedule = [
    { train: "Train 12", time: "10:00 AM", destination: "Central" },
    { train: "Train 17", time: "10:15 AM", destination: "North Station" },
    { train: "Train 23", time: "10:30 AM", destination: "East Side" },
    { train: "Train 29", time: "10:45 AM", destination: "West Depot" },
    { train: "Train 34", time: "11:00 AM", destination: "South Station" },
    { train: "Train 45", time: "11:15 AM", destination: "Downtown" },
    { train: "Train 51", time: "11:30 AM", destination: "Uptown" },
  ];

  const [isModalOpen, setIsModalOpen] = useState(false);
  const modalRef = useRef(null);

  const handleOutsideClick = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      setIsModalOpen(false);
    }
  };

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
      document.addEventListener("mousedown", handleOutsideClick);
    } else {
      document.body.style.overflow = "";
      document.removeEventListener("mousedown", handleOutsideClick);
    }
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [isModalOpen]);

  const previewSchedule = schedule.slice(0, 4);

  const ScheduleTable = ({ entries }) => (
    <table className="w-full border-collapse bg-white shadow rounded-lg overflow-hidden">
      <thead>
        <tr className="bg-blue-100 text-blue-800 uppercase text-sm font-semibold">
          <th className="py-3 px-4 text-left">Train</th>
          <th className="py-3 px-4 text-left">Time</th>
          <th className="py-3 px-4 text-left">Destination</th>
        </tr>
      </thead>
      <tbody>
        {entries.map((item, idx) => (
          <tr
            key={idx}
            className={`transition hover:bg-blue-50 ${
              idx % 2 === 0 ? "bg-gray-50" : "bg-white"
            }`}
          >
            <td className="py-3 px-4 text-blue-800">{item.train}</td>
            <td className="py-3 px-4 text-blue-800">{item.time}</td>
            <td className="py-3 px-4 text-blue-800">{item.destination}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  return (
    <>
      <div className="bg-white rounded-2xl p-6 shadow-lg max-h-[320px] overflow-auto flex flex-col border border-blue-100">
        <h3 className="text-xl font-semibold text-blue-700 mb-6 text-center">
          Daily Schedule
        </h3>

        <ScheduleTable entries={previewSchedule} />

        {schedule.length > previewSchedule.length && (
          <button
            onClick={() => setIsModalOpen(true)}
            className="mt-6 self-center bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded-lg font-medium transition shadow"
          >
            View Full Schedule
          </button>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-40 backdrop-blur-sm flex items-center justify-center p-4">
          <div
            ref={modalRef}
            className="bg-white rounded-2xl w-full max-w-3xl max-h-[85vh] overflow-auto p-6 shadow-2xl relative border border-blue-100"
          >
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-blue-600 hover:text-blue-800 text-2xl font-bold focus:outline-none"
              aria-label="Close modal"
            >
              &times;
            </button>
            <h3 className="text-2xl font-bold text-blue-700 mb-6 text-center">
              Full Daily Schedule
            </h3>

            <ScheduleTable entries={schedule} />
          </div>
        </div>
      )}
    </>
  );
};

export default SchedulePanel;
