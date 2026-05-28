import React from 'react';

export default function DashboardView({ tasks = [], projects = [] }) {
  // 1. DYNAMIC METRICS CALCULATION
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.status === 'completed').length;
  const pendingTasks = tasks.filter(task => task.status !== 'completed').length;
  const activeProjects = projects.length;

  // 2. CONSTRUCT DATA MATRIX
  const cards = [
    { title: "Total Tasks", value: totalTasks, color: "text-blue-400" },
    { title: "Completed", value: completedTasks, color: "text-green-400" },
    { title: "Pending", value: pendingTasks, color: "text-amber-400" },
    { title: "Active Projects", value: activeProjects, color: "text-purple-400" }
  ];

  return (
    <div className="animate-in fade-in duration-200">
      <h1 className="text-xl font-semibold mb-6">Orbit Overview</h1>
      
      {/* METRICS STATS GRID */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {cards.map((card, idx) => (
          <div key={idx} className="app-panel p-5 rounded-xl shadow-lg">
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">{card.title}</p>
            <p className={`text-3xl font-bold mt-2 ${card.color}`}>{card.value}</p>
          </div>
        ))}
      </div>

      {/* QUICK INSIGHTS PANEL (Bonus value for your presentation) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* RECENT PENDING TASKS PREVIEW */}
        <div className="app-panel p-5 rounded-xl shadow-lg">
          <h2 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wider text-[10px]">Urgent Focus Items</h2>
          <div className="space-y-2">
            {tasks
              .filter(t => t.status !== 'completed')
              .slice(0, 3) // Show top 3 pending items
              .map(t => (
                <div key={t.id} className="flex justify-between items-center bg-[#121214] p-3 rounded-lg text-xs">
                  <span className="truncate max-w-[180px] font-medium text-white">{t.title}</span>
                  <span className="text-[9px] uppercase font-bold text-red-400 bg-[#27272a] px-1.5 py-0.5 rounded">
                    {t.priority || 'medium'}
                  </span>
                </div>
              ))}
            {tasks.filter(t => t.status !== 'completed').length === 0 && (
              <p className="text-xs text-zinc-500 italic py-2">All caught up! Zero pending items.</p>
            )}
          </div>
        </div>

        {/* WORKSPACE VELOCITY PROGRESS BAR */}
        <div className="app-panel p-5 rounded-xl shadow-lg flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-semibold text-gray-400 mb-2 uppercase tracking-wider text-[10px]">Completion Velocity</h2>
            <p className="text-xs text-zinc-400">Track your total architectural implementation metrics.</p>
          </div>
          <div className="mt-4">
            <div className="flex justify-between text-xs font-mono mb-1 text-zinc-500">
              <span>Progress</span>
              <span>{totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0}%</span>
            </div>
            {/* SOLID BACKGROUND TRACKER BAR */}
            <div className="w-full bg-[#121214] h-2 rounded-full overflow-hidden">
              <div 
                className="bg-green-500 h-full transition-all duration-500 ease-out"
                style={{ width: `${totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0}%` }}
              />
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
