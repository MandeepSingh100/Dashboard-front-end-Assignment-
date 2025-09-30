
import React, { useState } from "react";

const AddWidgetModal = ({ onClose, onConfirm }) => {
  const [activeTab, setActiveTab] = useState("CSPM");
  const [selectedWidgets, setSelectedWidgets] = useState([]);

  // Example widgets per tab
  const widgetOptions = {
    CSPM: ["Cloud Accounts", "Cloud Account Risk Assessment"],
    CWPP: ["Top 5 Namespace Alerts", "Workload Alerts"],
    Image: ["Image Risk Assessment", "Image Security Issues"],
    Ticket: ["Open Tickets", "Closed Tickets"],
  };

  const handleCheckboxChange = (widget) => {
    setSelectedWidgets((prev) =>
      prev.includes(widget)
        ? prev.filter((w) => w !== widget)
        : [...prev, widget]
    );
  };

  return (
    <div className="fixed inset-0 left-[800px]">
      {/* 🔹 Changed width to 400px */}
      <div className="bg-white w-[562px] h-[99vh] rounded-lg shadow-lg overflow-hidden">
        {/* Header */}
        <div className="bg-[#1e3a8a] text-white px-6 py-3 flex justify-between items-center">
          <h2 className="text-lg font-semibold">Add Widget</h2>
          <button onClick={onClose} className="text-white text-xl cursor-pointer ">×</button>
        </div>

        {/* Tabs */}
          <p className="py-3 px-5">Personalise your dashboard by adding the following widget</p>
        <div className="flex border-b px-6">
          {Object.keys(widgetOptions).map((tab) => (
            <button
              key={tab}
              className={`py-2 px-3 text-sm font-medium ${
                activeTab === tab
                  ? "border-b-2 border-[#1e3a8a] text-black"
                  : "text-gray-500 hover:text-[#1e3a8a]"
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Widget List */}
        <div className="p-4 space-y-3 max-h-56 overflow-y-auto">
          {widgetOptions[activeTab].map((widget) => (
            <label
              key={widget}
              className="flex items-center space-x-3 cursor-pointer border px-3 py-2 rounded-md hover:bg-gray-100"
            >
              <input
                type="checkbox"
                checked={selectedWidgets.includes(widget)}
                onChange={() => handleCheckboxChange(widget)}
                className="w-4 h-4 text-blue-600"
              />
              <span className="text-gray-700">{widget}</span>
            </label>
          ))}
        </div>

        {/* Footer */}
       <div className="flex justify-end relative top-77">
         <div className="flex justify-end space-x-3 bg-gray-50 px-4 py-3">
          <button
            onClick={onClose}
            className="px-4 cursor-pointer py-2 rounded-lg border border-indigo-400 hover:bg-gray-200"
          >
            Cancel
          </button>
          <button
            onClick={() => onConfirm(selectedWidgets)}
            className="px-4 cursor-pointer py-2 rounded-lg bg-indigo-900 text-white hover:bg-blue-900"
          >
            Confirm
          </button>
        </div>
       </div>
      </div>
    </div>
  );
};

export default AddWidgetModal;
