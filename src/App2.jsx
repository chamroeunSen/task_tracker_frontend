import React, { useEffect, useState } from 'react';
import DashboardView from './components/DashboardView';
import ProjectsView from './components/ProjectsView';
import TasksView from './components/TasksView';

// IMPORT YOUR REAL API CONTROLLERS
import {
  getTasks,
  createTask,
  toggleTask,
  deleteTask,
  getProjects,
  createProject,
  toggleProject,
  deleteProject
} from './api';

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); 
  const [isModalOpen, setIsModalOpen] = useState(false);     

  // CORE LIVE STATES
  const [tasks, setTasks] = useState([]);
  const [taskForm, setTaskForm] = useState({
    title: '', description: '', projectId: '', priority: 'medium', status: 'todo'
  });

  // PROJECTS HARDCODED OR ACCESSIBLE DATA STORAGE
  const [projects, setProjects] = useState([]);

  // 1. LIVE BACKEND DATABASE CONNECTION INITIALIZER
  async function loadTasks() {
    try {
      const data = await getTasks();
      setTasks(data || []);
      const projectData = await getProjects();
      setProjects(projectData || []);
    } catch (err) {
      console.error("Failed to sync backend records:", err);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  // 2. ADAPTED DATA CREATION CONTROLLER
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setTaskForm(prev => ({ ...prev, [name]: value }));
  };

  async function handleAddTask(e) {
    e.preventDefault();
    if (!taskForm.title.trim()) return;

    // Send payload straight to your API module
    await createTask(taskForm.title, taskForm.projectId, taskForm.priority, taskForm.status, taskForm.description);

    // Completely clear state input parameters on close
    setTaskForm({ title: '', description: '', projectId: '', priority: 'medium', status: 'todo' });
    setIsModalOpen(false);
    loadTasks(); // Pull fresh database updates
  }

  // 3. PERSISTED STATE CALLBACK ACTIONS
  async function handleToggle(taskId, currentStatus) {
    const nextStatus = currentStatus === 'done' ? 'todo' : 'done';
    await toggleTask(taskId, nextStatus);
    loadTasks();
  }

  async function handleDeleteTask(id) {
    await deleteTask(id);
    loadTasks();
  }

  return (
    <div className="flex h-screen w-screen overflow-hidden">
      
      {/* MOBILE HAMBURGER MECHANISM */}
      <button 
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="md:hidden fixed top-4 left-4 z-50 app-panel border p-2 rounded-lg text-white"
      >
        ☰
      </button>

      {/* SIDEBAR NAVIGATION AREA */}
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

      {/* MOBILE OVERLAY SHIELD PANEL */}
      {isSidebarOpen && <div onClick={() => setIsSidebarOpen(false)} className="fixed inset-0 bg-[#09090b] z-30 md:hidden" />}

      {/* PRIMARY RENDER OUTLETS */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8 pt-16 md:pt-8">
        <div className="max-w-4xl mx-auto">
          {currentPage === 'dashboard' && <DashboardView tasks={tasks} projects={projects} />}
          {currentPage === 'projects' && (
            <ProjectsView 
              projects={projects} 
              setProjects={setProjects} 
              onSelectProject={(id) => { setSelectedProjectId(id); setCurrentPage('tasks'); }} 
            />
          )}
          {currentPage === 'tasks' && (
            <TasksView 
              taskList={tasks}
              projects={projects}
              filterProjectId={selectedProjectId} 
              onToggleTask={handleToggle}
              onDeleteTask={handleDeleteTask}
              onRefresh={loadTasks}
            />
          )}
        </div>
      </main>

      {/* FLOATING ACTION BUTTON */}
      <button onClick={() => setIsModalOpen(true)} className="md:hidden fixed bottom-6 right-6 bg-white text-black w-12 h-12 rounded-full flex items-center justify-center text-xl shadow-lg font-bold z-40">
        +
      </button>

      {/* CREATION POPUP MODAL WRAPPER */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="app-panel rounded-xl shadow-2xl w-full max-w-lg p-6 text-sm">
            <h3 className="text-base font-semibold mb-4 text-gray-400">Create New Task</h3>
            
            <form onSubmit={handleAddTask} className="space-y-4">
              <input 
                type="text" name="title" required value={taskForm.title} onChange={handleInputChange}
                placeholder="Task title" className="w-full bg-transparent border-b border-[#3f3f46] text-lg rounded-none px-0 pb-2 focus:border-gray-400" 
              />
              
              <textarea 
                name="description" value={taskForm.description} onChange={handleInputChange}
                placeholder="Add description..." className="w-full bg-transparent border-none rounded-none p-0 h-20 resize-none focus:ring-0" 
              />
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div>
                  <label className="block text-[10px] text-gray-500 uppercase font-bold mb-1">Project</label>
                  <select name="projectId" value={taskForm.projectId} onChange={handleInputChange} className="w-full text-xs bg-[#121214]">
                    <option value="">None (No Project)</option>
                    {projects.map(p => <option key={p.projectId} value={p.projectId}>{p.title}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] text-gray-500 uppercase font-bold mb-1">Priority</label>
                  <select name="priority" value={taskForm.priority} onChange={handleInputChange} className="w-full text-xs bg-[#121214]">
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] text-gray-500 uppercase font-bold mb-1">Status</label>
                  <select name="status" value={taskForm.status} onChange={handleInputChange} className="w-full text-xs bg-[#121214]">
                    <option value="todo">To Do</option>
                    <option value="in_progress">In Progress</option>
                    <option value="done">Done</option>
                  </select>
                </div>
              </div>
              
              <div className="flex justify-end space-x-2 pt-4 border-t border-[#3f3f46] mt-6">
                <button 
                  type="button" 
                  onClick={() => {
                    setTaskForm({ title: '', description: '', projectId: '', priority: 'medium', status: 'todo' });
                    setIsModalOpen(false);
                  }} 
                  className="px-3 py-1.5 text-xs font-medium text-gray-400 bg-[#121214] rounded-md"
                >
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
