import React, { useState } from 'react';
import DashboardView from './components/DashboardView';
import ProjectsView from './components/ProjectsView';
import TasksView from './components/TasksView';

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); 
  const [isModalOpen, setIsModalOpen] = useState(false);     

  const [taskForm, setTaskForm] = useState({
    title: '', description: '', projectId: '', priority: 'medium', status: 'todo'
  });

  // Mock Projects Data
  const [projects, setProjects] = useState([
    { projectId: 'p1', title: 'Website Redesign', description: 'Overhaul company site' },
    { projectId: 'p2', title: 'Mobile API Integration', description: 'Build endpoints for native app' }
  ]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setTaskForm(prev => ({ ...prev, [name]: value }));
  };

  const handleCreateTask = (e) => {
    e.preventDefault();
    console.log("Submitting task form:", taskForm);
    setTaskForm({ title: '', description: '', projectId: '', priority: 'medium', status: 'todo' });
    setIsModalOpen(false);
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden">
      
      {/* MOBILE HAMBURGER BUTTON */}
      <button 
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="md:hidden fixed top-4 left-4 z-50 app-panel border p-2 rounded-lg text-white"
      >
        ☰
      </button>

      {/* SIDEBAR: SOLID OPAQUE DARK FOR MOBILE SAFETY */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-[#18181c] border-r border-[#222226] flex flex-col p-4 justify-between transition-transform duration-200 ease-in-out
        md:relative md:transform-none ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="space-y-6 mt-12 md:mt-0">
          <div className="px-2 py-1 font-semibold text-xs tracking-wider text-gray-500 uppercase">
            ⚙️ Workspace
          </div>
          
          <nav className="space-y-1">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: '📊' },
              { id: 'projects', label: 'Projects', icon: '📁' },
              { id: 'tasks', label: 'All Tasks', icon: '✅' }
            ].map(item => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentPage(item.id);
                  if (item.id !== 'tasks') setSelectedProjectId(null);
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center space-x-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  currentPage === item.id ? 'bg-[#222226] text-white font-semibold' : 'text-gray-400 hover:bg-[#1c1c20]'
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <button onClick={() => setIsModalOpen(true)} className="primary w-full text-sm">
          + New Task
        </button>
      </aside>

      {/* MOBILE OVERLAY: SOLID BLACK OVERLAY */}
      {isSidebarOpen && <div onClick={() => setIsSidebarOpen(false)} className="fixed inset-0 bg-black/70 z-30 md:hidden" />}

      {/* MAIN LAYOUT WRAPPER */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8 pt-16 md:pt-8">
        <div className="max-w-4xl mx-auto">
          {currentPage === 'dashboard' && <DashboardView />}
          {currentPage === 'projects' && <ProjectsView onSelectProject={(id) => { setSelectedProjectId(id); setCurrentPage('tasks'); }} projects={projects} setProjects={setProjects} />}
          {currentPage === 'tasks' && <TasksView filterProjectId={selectedProjectId} projects={projects} />}
        </div>
      </main>

      {/* FLOATING ACTION BUTTON */}
      <button onClick={() => setIsModalOpen(true)} className="md:hidden fixed bottom-6 right-6 bg-white text-black w-12 h-12 rounded-full flex items-center justify-center text-xl shadow-lg font-bold z-40">
        +
      </button>

      {/* GLOBAL MODAL PANEL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="app-panel border rounded-xl shadow-2xl w-full max-w-lg p-6 text-sm">
            <h3 className="text-base font-semibold mb-4 text-gray-400">Create New Task</h3>
            
            <form onSubmit={handleCreateTask} className="space-y-4">
              <input 
                type="text" name="title" required value={taskForm.title} onChange={handleInputChange}
                placeholder="Task title" className="w-full bg-transparent border-b border-[#2e2e34] text-lg rounded-none px-0 pb-2 focus:border-gray-400" 
              />
              
              <textarea 
                name="description" value={taskForm.description} onChange={handleInputChange}
                placeholder="Add description..." className="w-full bg-transparent border-none rounded-none p-0 h-20 resize-none focus:ring-0" 
              />
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div>
                  <label className="block text-[10px] text-gray-500 uppercase font-bold mb-1">Project</label>
                  <select name="projectId" value={taskForm.projectId} onChange={handleInputChange} className="w-full text-xs">
                    <option value="">None (No Project)</option> {/* Optional Key Choice */}
                    {projects.map(p => <option key={p.projectId} value={p.projectId}>{p.title}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] text-gray-500 uppercase font-bold mb-1">Priority</label>
                  <select name="priority" value={taskForm.priority} onChange={handleInputChange} className="w-full text-xs">
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] text-gray-500 uppercase font-bold mb-1">Status</label>
                  <select name="status" value={taskForm.status} onChange={handleInputChange} className="w-full text-xs">
                    <option value="todo">To Do</option>
                    <option value="in_progress">In Progress</option>
                    <option value="done">Done</option>
                  </select>
                </div>
              </div>
              
              <div className="flex justify-end space-x-2 pt-4 border-t border-[#222226] mt-6">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-3 py-1.5 text-xs font-medium text-gray-400 bg-[#222226] hover:bg-[#2b2b30] rounded-md">
                  Cancel
                </button>
                <button type="submit" className="primary text-xs">
                  Create Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
