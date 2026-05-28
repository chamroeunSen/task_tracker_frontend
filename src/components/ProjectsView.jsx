import React, { useState } from 'react';

export default function ProjectsView({ onSelectProject, projects, setProjects }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ title: '', description: '' });

  const startCreate = () => {
    setForm({ title: '', description: '' });
    setEditingId(null);
    setIsEditing(true);
  };

  const startEdit = (e, proj) => {
    e.stopPropagation(); // Prevents jumping into task list
    setForm({ title: proj.title, description: proj.description || '' });
    setEditingId(proj.projectId);
    setIsEditing(true);
  };

  const handleDelete = (e, id) => {
    e.stopPropagation();
    setProjects(projects.filter(p => p.projectId !== id));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      // Update Operation
      setProjects(projects.map(p => p.projectId === editingId ? { ...p, ...form } : p));
    } else {
      // Create Operation
      const newProj = { projectId: 'p_' + Date.now(), ...form };
      setProjects([...projects, newProj]);
    }
    setIsEditing(false);
  };

  return (
    <div className="animate-in fade-in duration-200">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-semibold">Projects</h1>
        {!isEditing && (
          <button onClick={startCreate} className="primary text-xs py-1.5 px-3">
            + Add Project
          </button>
        )}
      </div>

      {isEditing && (
        <form onSubmit={handleSubmit} className="app-panel border p-4 rounded-xl mb-6 space-y-3">
          <h3 className="text-sm font-semibold text-gray-400">{editingId ? 'Edit Project' : 'New Project'}</h3>
          <input type="text" placeholder="Project Title" required value={form.title} onChange={e => setForm({...form, title: e.target.value})} className="w-full text-sm" />
          <input type="text" placeholder="Project Description" value={form.description} onChange={e => setForm({...form, description: e.target.value})} className="w-full text-sm" />
          <div className="flex justify-end space-x-2">
            <button type="button" onClick={() => setIsEditing(false)} className="text-xs bg-[#222226] text-gray-400 px-3 py-1.5 rounded-lg">Cancel</button>
            <button type="submit" className="primary text-xs py-1.5 px-3">Save</button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {projects.map(proj => (
          <div 
            key={proj.projectId} 
            onClick={() => onSelectProject(proj.projectId)}
            className="app-panel border p-4 rounded-xl flex justify-between items-center cursor-pointer hover:border-gray-500 transition-colors"
          >
            <div>
              <span className="font-medium text-sm block">{proj.title}</span>
              <span className="text-xs text-gray-500 mt-1 block">{proj.description}</span>
            </div>
            <div className="flex space-x-2">
              <button onClick={(e) => startEdit(e, proj)} className="text-xs bg-[#222226] text-blue-400 px-2 py-1 rounded-md">Edit</button>
              <button onClick={(e) => handleDelete(e, proj.projectId)} className="text-xs bg-[#222226] text-red-400 px-2 py-1 rounded-md">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
