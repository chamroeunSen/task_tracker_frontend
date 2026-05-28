import React, { useEffect, useState } from 'react';
import DashboardView from './components/DashboardView';
import ProjectsView from './components/ProjectsView';
import TasksView from './components/TasksView';
import AuthView from './components/AuthView'; // Import our secure gate

// Import our pure front-to-back API handlers
import { 
  getTasks, createTask, updateTask, deleteTask,
  getProjects, createProject, updateProject, deleteProject,
  login, register
} from './api';

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); 
  const [isModalOpen, setIsModalOpen] = useState(false);     

  // CORE LIVE REMOTE DATA ARRAYS
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);

  // TASK BLUEPRINT INPUT BUFFER
  const [taskForm, setTaskForm] = useState({
    title: '', description: '', projectId: '', priority: 'medium', status: 'todo'
  });

  // Read existing session passport token state on initial application layout load
  const [token, setToken] = useState(localStorage.getItem('orbit_token') || null);
  

  const handleAuthSuccess = (newToken) => {
    localStorage.setItem('orbit_token', newToken);
    setToken(newToken);
    loadData(); // Fire database fetches once access keys pass verification gates
  };

  const handleLogout = () => {
    localStorage.removeItem('orbit_token');
    setToken(null);
    setTasks([]); // Clean data rows from component memory array space
  };

  


  // INITIALIZER PIPELINE
async function loadData() {
  // Early exit to stop making useless web requests.
  if (!localStorage.getItem('orbit_token')) return; 
  
  try {
    const [allTasks, allProjects] = await Promise.all([getTasks(), getProjects()]);
    
    // Fallback defaults to ensure variables are always arrays before hitting view states
    setTasks(Array.isArray(allTasks) ? allTasks : []);
    setProjects(Array.isArray(allProjects) ? allProjects : []);
  } catch (err) {
    console.error("Security interception caught during sync:", err.message);
    
    // AUTOMATIC LOGOUT ON EXPIRED OR INVALID ACCESS PASSPORTS
    if (err.message.includes("missing") || err.message.includes("expired") || err.message.includes("token")) {
      localStorage.removeItem('orbit_token');
      setToken(null); // Instantly clears view layout back to login panel
      setTasks([]);
      setProjects([]);
      alert("Your workspace session has expired. Please sign in again.");
    }
  }
}

  useEffect(() => {
    if (token) {
      loadData();
    } else {
      // Flush memory data arrays instantly on exit so no stale rows bleed through
      setTasks([]);
      setProjects([]);
      setCurrentPage('dashboard');
    }
  }, [token]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setTaskForm(prev => ({ ...prev, [name]: value }));
  };

  const clearFormAndClose = () => {
    setTaskForm({ title: '', description: '', projectId: '', priority: 'medium', status: 'todo' });
    setIsModalOpen(false);
  };

  // CREATE TASK HANDLER
  async function handleAddTask(e) {
    e.preventDefault();
    if (!taskForm.title.trim()) return;

    const newTaskPayload = {
      id: Date.now().toString(),
      projectId: taskForm.projectId, // Will be empty string if "None" selected
      title: taskForm.title,
      description: taskForm.description,
      priority: taskForm.priority,
      status: taskForm.status,
      createdAt: new Date().toISOString()
    };

    await createTask(newTaskPayload);
    clearFormAndClose();
    loadData(); // Sync list values
  }

  // TASK UTILITIES PASSED TO SUB-COMPONENTS
  async function handleToggleStatus(taskId, currentStatus) {
    const nextStatus = currentStatus === 'completed' ? 'todo' : 'completed';
    await updateTask(taskId, { status: nextStatus });
    loadData();
  }

  async function handleRenameTask(taskId, newTitle) {
    await updateTask(taskId, { title: newTitle });
    loadData();
  }

  async function handleDeleteTask(taskId) {
    await deleteTask(taskId);
    loadData();
  }

  // PROJECT UTILITIES PASSED TO PROJECTS VIEW
  async function handleAddProject(projectName, projectDescription) {
    const newProjectPayload = {
      projectName,
      projectDescription: projectDescription || '',
    };
    await createProject(newProjectPayload);
    loadData();
  }

  async function handleEditProject(projectId, projectName, projectDescription) {
    await updateProject(projectId, { projectName, projectDescription });
    loadData();
  }

  async function handleDeleteProject(projectId) {
    await deleteProject(projectId);
    loadData();
  }

  // ================= RENDER INTERCEPTOR =================
  if (!token) {
    return (
      <AuthView 
        onAuthSuccess={handleAuthSuccess}
        onLoginCall={login}
        onRegisterCall={register}
      />
    );
  }

  return (
    <div className="flex h-screen w-screen overflow-hidden">
      <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="md:hidden fixed top-4 left-4 z-50 app-panel p-2 rounded-lg text-white">☰</button>

      {/* SOLID SIDEBAR ENGINE */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#18181c] border-r border-[#222226] flex flex-col p-4 justify-between transition-transform duration-200 md:relative md:transform-none ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <div className="space-y-6 mt-12 md:mt-0">
          <div className="px-2 py-1 font-semibold text-xs text-gray-500 uppercase">Orbit Workspaces</div>
          <nav className="space-y-1">
            {[{ id: 'dashboard', label: 'Dashboard', icon: '📊' }, { id: 'projects', label: 'Projects', icon: '📁' }, { id: 'tasks', label: 'All Tasks', icon: '✅' }].map(item => (
              <button key={item.id} onClick={() => { setCurrentPage(item.id); if (item.id !== 'tasks') setSelectedProjectId(null); setIsSidebarOpen(false); }} className={`w-full flex items-center space-x-3 px-3 py-2 text-sm rounded-lg ${currentPage === item.id ? 'bg-[#222226] text-white font-semibold' : 'text-gray-400 hover:bg-[#1c1c20]'}`}>
                <span>{item.icon}</span><span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="primary w-full text-sm">+ New Task</button>
        {/* Tip: You can place a "Logout" link button right at the very bottom of your sidebar array loop link list like this: */}
        <button onClick={handleLogout} className="text-xs text-red-400 hover:text-red-300 font-bold p-2 text-left mt-auto">🔒 Sign Out</button>
        
      </aside>

      {isSidebarOpen && <div onClick={() => setIsSidebarOpen(false)} className="fixed inset-0 bg-[#09090b] z-30 md:hidden" />}

      {/* CORE FRAME LAYOUT VIEWS */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8 pt-16 md:pt-8">
        <div className="max-w-4xl mx-auto">
          {currentPage === 'dashboard' && <DashboardView tasks={tasks} projects={projects} />}
          
          {currentPage === 'projects' && (
            <ProjectsView 
              projects={projects} 
              onAddProject={handleAddProject}
              onEditProject={handleEditProject}
              onDeleteProject={handleDeleteProject}
              onSelectProject={(id) => { setSelectedProjectId(id); setCurrentPage('tasks'); }} 
            />
          )}
          
          {currentPage === 'tasks' && (
            <TasksView 
              tasks={tasks} 
              projects={projects} 
              filterProjectId={selectedProjectId} 
              onToggleTask={handleToggleStatus}
              onRenameTask={handleRenameTask}
              onDeleteTask={handleDeleteTask} 
              onRefresh={loadData}
            />
          )}
        </div>
      </main>

      {/* MOBILE ACTION TRIGGER BUTTON */}
      <button onClick={() => setIsModalOpen(true)} className="md:hidden fixed bottom-6 right-6 bg-white text-black w-12 h-12 rounded-full flex items-center justify-center text-xl shadow-lg font-bold z-40">
        +
      </button>

      {/* SOLID TASK CREATOR POPUP MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="app-panel rounded-xl shadow-2xl w-full max-w-lg p-6 text-sm">
            <h3 className="text-base font-semibold mb-4 text-gray-400">Create New Task</h3>
            <form onSubmit={handleAddTask} className="space-y-4">
              <input type="text" name="title" required value={taskForm.title} onChange={handleInputChange} placeholder="Task title" className="w-full bg-transparent border-b border-[#3f3f46] text-lg rounded-none px-0 pb-2 focus:border-gray-400" />
              <textarea name="description" value={taskForm.description} onChange={handleInputChange} placeholder="Add description..." className="w-full bg-transparent border-none rounded-none p-0 h-20 resize-none focus:ring-0" />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div>
                  <label className="block text-[10px] text-gray-500 uppercase font-bold mb-1">Project</label>
                  <select name="projectId" value={taskForm.projectId} onChange={handleInputChange} className="w-full text-xs bg-[#121214]">
                    <option value="">None</option>
                    {projects.map(p => <option key={p.projectId} value={p.projectId}>{p.projectName}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] text-gray-500 uppercase font-bold mb-1">Priority</label>
                  <select name="priority" value={taskForm.priority} onChange={handleInputChange} className="w-full text-xs bg-[#121214]">
                    <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] text-gray-500 uppercase font-bold mb-1">Status</label>
                  <select name="status" value={taskForm.status} onChange={handleInputChange} className="w-full text-xs bg-[#121214]">
                    <option value="todo">To Do</option><option value="in_progress">In Progress</option><option value="completed">Completed</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end space-x-2 pt-4 border-t border-[#3f3f46] mt-6">
                <button type="button" onClick={clearFormAndClose} className="px-3 py-1.5 text-xs font-medium text-gray-400 bg-[#121214] rounded-md">Cancel</button>
                <button type="submit" className="primary text-xs">Create Task</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
