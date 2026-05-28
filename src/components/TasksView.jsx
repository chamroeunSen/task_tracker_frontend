import React, { useState } from 'react';

export default function TasksView({ filterProjectId, projects }) {
  // Mock internal mutable task storage for demo purposes
  const [tasks, setTasks] = useState([
    { id: "t1", projectId: "p1", title: "Update DynamoDB schema parameters", status: "in_progress", priority: "high" },
    { id: "t2", projectId: "", title: "Build responsive React web sidebar layout", status: "todo", priority: "medium" }
  ]);

  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ title: '', priority: '', status: '', projectId: '' });

  const startEdit = (task) => {
    setEditingId(task.id);
    setEditForm({ title: task.title, priority: task.priority, status: task.status, projectId: task.projectId });
  };

  const handleSaveUpdate = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, ...editForm } : t));
    setEditingId(null);
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  // Filter tasks if clicked from a project view
  const filteredTasks = filterProjectId ? tasks.filter(t => t.projectId === filterProjectId) : tasks;

  return (
    <div className="animate-in fade-in duration-200">
      <h1 className="text-xl font-semibold mb-6">
        {filterProjectId ? `Tasks for ${projects.find(p => p.projectId === filterProjectId)?.title || 'Project'}` : 'All Tasks'}
      </h1>

      <div className="space-y-3">
        {filteredTasks.map(task => (
          <div key={task.id} className="app-panel border p-4 rounded-xl">
            {editingId === task.id ? (
              // EDIT INLINE MODE
              <div className="space-y-3">
                <input type="text" value={editForm.title} onChange={e => setEditForm({...editForm, title: e.target.value})} className="w-full text-sm" />
                <div className="grid grid-cols-3 gap-2">
                  <select value={editForm.priority} onChange={e => setEditForm({...editForm, priority: e.target.value})} className="text-xs">
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                  <select value={editForm.status} onChange={e => setEditForm({...editForm, status: e.target.value})} className="text-xs">
                    <option value="todo">Todo</option>
                    <option value="in_progress">In Progress</option>
                    <option value="done">Done</option>
                  </select>
                  <select value={editForm.projectId} onChange={e => setEditForm({...editForm, projectId: e.target.value})} className="text-xs">
                    <option value="">No Project</option>
                    {projects.map(p => <option key={p.projectId} value={p.projectId}>{p.title}</option>)}
                  </select>
                </div>
                <div className="flex justify-end space-x-2 pt-2">
                  <button onClick={() => setEditingId(null)} className="text-xs bg-[#222226] text-gray-400 px-3 py-1">Cancel</button>
                  <button onClick={() => handleSaveUpdate(task.id)} className="primary text-xs py-1 px-3">Save</button>
                </div>
              </div>
            ) : (
              // DEFAULT VIEW MODE
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm font-medium">{task.title}</p>
                  <div className="flex space-x-2 mt-2">
                    <span className="text-[9px] uppercase font-bold bg-[#222226] text-red-400 px-1.5 py-0.5 rounded border border-[#2e2e34]">
                      {task.priority}
                    </span>
                    <span className="text-[9px] uppercase font-bold bg-[#222226] text-gray-400 px-1.5 py-0.5 rounded border border-[#2e2e34]">
                      {task.status.replace('_', ' ')}
                    </span>
                    {task.projectId && (
                      <span className="text-[9px] font-medium bg-[#222226] text-purple-400 px-1.5 py-0.5 rounded border border-[#2e2e34]">
                        📁 {projects.find(p => p.projectId === task.projectId)?.title || 'Assigned'}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button onClick={() => startEdit(task)} className="text-xs bg-[#222226] text-blue-400 px-2 py-1 rounded-md">Edit</button>
                  <button onClick={() => handleDelete(task.id)} className="text-xs bg-[#222226] text-red-400 px-2 py-1 rounded-md">Delete</button>
                </div>
              </div>
            )}
          </div>
        ))}
        {filteredTasks.length === 0 && (
          <p className="text-xs text-gray-500 text-center py-6">No tasks found matching this viewport criteria.</p>
        )}
      </div>
    </div>
  );
}
