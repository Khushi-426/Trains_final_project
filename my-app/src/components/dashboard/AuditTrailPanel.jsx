// src/components/dashboard/AuditTrailPanel.jsx
import React, { useState, useEffect, useRef } from "react";

const AuditTrailPanel = ({ logs }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const modalRef = useRef(null);

  // Handle clicks outside modal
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

  const previewLogs = logs.slice(0, 5);

  const LogList = ({ entries }) => (
    <ul className="space-y-4">
      {entries.length === 0 ? (
        <li className="text-center text-sm text-gray-400 italic py-6">
          No logs to display
        </li>
      ) : (
        entries.map((log, index) => (
          <li
            key={index}
            className="border border-blue-100 rounded-xl p-4 bg-white shadow-sm hover:shadow-md transition"
          >
            <div className="text-sm font-medium text-blue-800 mb-1">
              {log.user}{" "}
              <span className="text-xs font-normal text-blue-500">
                @ {new Date(log.timestamp).toLocaleString()}
              </span>
            </div>
            <div className="text-blue-700 text-sm">{log.action}</div>
            <div className="text-blue-400 italic text-xs mt-1">{log.details}</div>
          </li>
        ))
      )}
    </ul>
  );

  return (
    <>
      {/* Panel View */}
      <div className="bg-white rounded-2xl shadow-lg p-6 h-full overflow-auto flex flex-col border border-blue-100">
        <h3 className="text-xl font-semibold text-blue-700 mb-4 text-center">
          Audit Trail
        </h3>

        <LogList entries={previewLogs} />

        <button
          onClick={() => setIsModalOpen(true)}
          className="mt-6 self-center bg-blue-600 hover:bg-blue-700 text-white py-2 px-5 rounded-lg font-medium shadow transition"
        >
          View Full Audit Trail
        </button>
      </div>

      {/* Fullscreen Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-6 animate-fade-in">
          <div
            ref={modalRef}
            className="bg-white rounded-2xl w-full max-w-4xl max-h-[85vh] overflow-auto p-6 shadow-2xl relative border border-blue-100"
          >
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-blue-600 hover:text-blue-800 text-2xl font-bold focus:outline-none"
              aria-label="Close modal"
            >
              &times;
            </button>

            <h3 className="text-2xl font-bold text-blue-700 mb-6 text-center">
              Full Audit Trail
            </h3>

            <LogList entries={logs} />
          </div>
        </div>
      )}
    </>
  );
};

export default AuditTrailPanel;
