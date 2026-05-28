import React, { useState } from 'react';
import { updateTask } from '../api';



export default function TasksView({ 
  filterProjectId, 
  projects, 
  tasks, 
  onRenameTask, // This passes updates via App.jsx
  onDeleteTask,
  onRefresh
}) {
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ title: '', description: '', priority: '', projectId: '' });

  // 1. OPEN EDIT SELECTIONS FOR TEXT/PRIORITY/PROJECT ONLY
  const startEdit = (task) => {
    setEditingId(task.id);
    setEditForm({
      title: task.title || '',
      description: task.description || '',
      priority: task.priority || 'medium',
      projectId: task.projectId || ''
    });
  };

  // SAVE EDITS (RETAINS EXISTING WORKFLOW STATUS FROM CELL)
  const handleSaveUpdate = async (task) => {
    if (!editForm.title.trim()) return;
    
    try {
      await updateTask(task.id, {
          ...editForm,
          status: task.status // Maintains current external status
        })
      
      setEditingId(null);
      await onRefresh(); 
    } catch (err) {
      console.error("Failed to commit task text changes:", err);
    }
  };

  // 2. LIVE EXTERNAL STATUS DROPDOWN HANDLER
  const handleExternalStatusChange = async (taskId, nextStatus) => {
    try {
      await updateTask(taskId, { 
        status: nextStatus // Maintains current external status
        })

      await onRefresh(); 
    } catch (err) {
      console.error("Failed to alter remote task status container:", err);
    }
  };

  const filteredTasks = filterProjectId !== null 
    ? tasks.filter(t => {
        if (filterProjectId === "") {
          return !t.projectId || t.projectId === "";
        }
        return t.projectId === filterProjectId;
      }) 
    : tasks;

  return (
    <div className="animate-in fade-in duration-200">
      <h1 className="text-xl font-semibold mb-6">
        {filterProjectId !== null 
          ? filterProjectId === "" 
            ? "📥 Unassigned Tasks" 
            : `Tasks for ${projects.find(p => p.projectId === filterProjectId)?.projectName || 'Project View'}` 
          : 'All Tasks'}
      </h1>

      <div className="space-y-3">
        {filteredTasks.map(task => (
          <div key={task.id} className="app-panel p-5 rounded-xl shadow-lg">
            
            {editingId === task.id ? (
              /* TEXT & BLUEPRINT CONTENT EDIT FORM MODE */
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-gray-500 uppercase">Modify Task Details</h4>
                
                <input 
                  type="text" 
                  value={editForm.title} 
                  onChange={e => setEditForm({...editForm, title: e.target.value})} 
                  className="w-full text-sm bg-[#121214] border-none" 
                  placeholder="Task title"
                />
                
                <textarea 
                  value={editForm.description} 
                  onChange={e => setEditForm({...editForm, description: e.target.value})} 
                  className="w-full text-sm bg-[#121214] border-none h-16 p-3 rounded-lg resize-none outline-none" 
                  placeholder="Add details/description..."
                />
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[9px] font-bold text-gray-500 uppercase mb-1">Priority</label>
                    <select value={editForm.priority} onChange={e => setEditForm({...editForm, priority: e.target.value})} className="text-xs bg-[#121214] border-none w-full">
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[9px] font-bold text-gray-500 uppercase mb-1">Project Assignment</label>
                    <select value={editForm.projectId} onChange={e => setEditForm({...editForm, projectId: e.target.value})} className="text-xs bg-[#121214] border-none w-full">
                      <option value="">No Project (Unassigned)</option>
                      {projects.map(p => <option key={p.projectId} value={p.projectId}>{p.projectName}</option>)}
                    </select>
                  </div>
                </div>

                <div className="flex justify-end space-x-2 pt-3 border-t border-[#3f3f46] mt-4">
                  <button onClick={() => setEditingId(null)} className="text-xs bg-[#2b2b32] text-gray-400 px-3 py-1.5 rounded-lg">
                    Cancel
                  </button>
                  <button onClick={() => handleSaveUpdate(task)} className="text-xs bg-blue-600 text-white font-bold px-4 py-1.5 rounded-lg shadow">
                    Save Changes
                  </button>
                </div>
              </div>
            ) : (
              /* CARD DISCOVERY VIEW (DROPDOWN MOVED OUTSIDE) */
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="space-y-1">
                  <h3 className={`text-sm font-medium ${task.status === 'completed' ? 'line-through text-zinc-500' : 'text-white'}`}>
                    {task.title}
                  </h3>
                  
                  {task.description ? (
                    <p className="text-xs text-zinc-400 max-w-lg">{task.description}</p>
                  ) : (
                    <p className="text-xs text-zinc-600 italic">No description context provided</p>
                  )}

                  {/* UPDATED DATE READOUT */}
                  <p className="text-[10px] text-zinc-500 font-mono pt-0.5">
                    Created at: {task.createdAt ? new Date(task.createdAt).toLocaleString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true }) : 'Stale timestamp'}
                  </p>

                  <div className="flex space-x-2 pt-1">
                    <span className="text-[9px] uppercase font-bold bg-[#121214] text-red-400 px-2 py-0.5 rounded">
                      {task.priority || 'medium'}
                    </span>
                    {task.projectId && (
                      <span className="text-[9px] font-medium bg-[#121214] text-purple-400 px-2 py-0.5 rounded">
                        📁 {projects.find(p => p.projectId === task.projectId)?.projectName || 'Assigned'}
                      </span>
                    )}
                  </div>
                </div>

                {/* PERSISTENT EXTERNAL OPTIONS CONTROLLERS */}
                <div className="flex items-center space-x-2 self-end sm:self-auto">
                  {/* INLINE EXTERNAL WORKFLOW STATUS DROPDOWN */}
                  <select 
                    value={task.status || 'todo'} 
                    onChange={(e) => handleExternalStatusChange(task.id, e.target.value)}
                    className="text-xs bg-[#121214] border-zinc-700 p-1.5 rounded-lg text-zinc-300 font-medium cursor-pointer"
                  >
                    <option value="todo">To Do</option>
                    <option value="in_progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>

                  <button 
                    onClick={() => startEdit(task)} 
                    className="text-xs bg-[#121214] text-blue-400 px-3 py-1.5 rounded-lg hover:bg-[#1e1e22]"
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => onDeleteTask(task.id)} 
                    className="text-xs bg-[#121214] text-red-400 px-3 py-1.5 rounded-lg hover:bg-[#1e1e22]"
                  >
                    Delete
                  </button>
                </div>
              </div>
            )}

          </div>
        ))}

        {filteredTasks.length === 0 && (
          <p className="text-xs text-zinc-500 text-center py-6 italic">No tasks found matching this viewport logic container.</p>
        )}
      </div>
    </div>
  );
}
