import React from 'react';

export default function DashboardView() {
  const cards = [
    { title: "Total Tasks", value: "12", color: "text-blue-400" },
    { title: "Completed", value: "8", color: "text-green-400" },
    { title: "Pending", value: "4", color: "text-amber-400" },
    { title: "Active Projects", value: "2", color: "text-purple-400" }
  ];

  return (
    <div className="animate-in fade-in duration-200">
      <h1 className="text-xl font-semibold mb-6">Workspace Overview</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {cards.map((card, idx) => (
          <div key={idx} className="app-panel border p-5 rounded-xl shadow-sm">
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">{card.title}</p>
            <p className={`text-3xl font-bold mt-2 ${card.color}`}>{card.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
