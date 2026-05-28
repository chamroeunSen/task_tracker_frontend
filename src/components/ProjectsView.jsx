import React, { useState } from 'react';

export default function ProjectsView({ onSelectProject, projects, setProjects }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  // State aligns strictly with your backend property names
  const [form, setForm] = useState({ projectName: '', projectDescription: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingId) {
      // UPDATE MECHANIC
      setProjects(projects.map(p => p.projectId === editingId ? { 
        ...p, 
        projectName: form.projectName,
        projectDescription: form.projectDescription // Saved even if empty string
      } : p));
    } else {
      // CREATE MECHANIC (Matches your schema structure exactly)
      const newProj = { 
        projectId: 'proj_' + Date.now(), 
        projectName: form.projectName,
        projectDescription: form.projectDescription || '', // Optional fallback
        createdAt: new Date().toISOString()
      };
      setProjects([...projects, newProj]);
    }
    
    setIsEditing(false);
  };

  const startEdit = (proj) => {
    setForm({ 
      projectName: proj.projectName, 
      projectDescription: proj.projectDescription || '' 
    });
    setEditingId(proj.projectId);
    setIsEditing(true);
  };

  return (
    <div className="animate-in fade-in duration-200">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-semibold">Projects</h1>
        {!isEditing && (
          <button 
            onClick={() => { setForm({ projectName: '', projectDescription: '' }); setEditingId(null); setIsEditing(true); }} 
            className="primary text-xs py-1.5 px-3"
          >
            + Add Project
          </button>
        )}
      </div>

      {/* CRUD PANEL */}
      {isEditing && (
        <form onSubmit={handleSubmit} className="app-panel p-4 rounded-xl mb-6 space-y-3">
          <h3 className="text-xs font-semibold text-gray-400">
            {editingId ? 'Edit Project Plan' : 'New Project Blueprint'}
          </h3>
          
          <input 
            type="text" 
            placeholder="Project Name" 
            required 
            value={form.projectName} 
            onChange={e => setForm({...form, projectName: e.target.value})} 
            className="w-full text-sm bg-[#121214]" 
          />
          
          <input 
            type="text" 
            placeholder="Description (Optional)" 
            value={form.projectDescription} 
            onChange={e => setForm({...form, projectDescription: e.target.value})} 
            className="w-full text-sm bg-[#121214]" 
          />
          
          <div className="flex justify-end space-x-2">
            <button 
              type="button" 
              onClick={() => setIsEditing(false)} 
              className="text-xs bg-[#121214] text-gray-400 px-3 py-1.5 rounded-lg"
            >
              Cancel
            </button>
            <button type="submit" className="primary text-xs py-1.5 px-3">
              Save Project
            </button>
          </div>
        </form>
      )}

      {/* STATIC ARCHIVE SLOT FOR UNASSIGNED ITEMS */}
      <div 
        onClick={() => onSelectProject("")} 
        className="app-panel p-4 rounded-xl flex justify-between items-center cursor-pointer border border-dashed border-zinc-700 hover:border-zinc-500 transition-colors mb-3"
      >
        <div>
          <span className="font-medium text-sm block text-zinc-400">📥 Unassigned Tasks</span>
          <span className="text-xs text-zinc-500 mt-1 block">
            Tasks that do not belong to any specific project blueprint.
          </span>
        </div>
        <span className="text-xs bg-[#121214] text-zinc-400 px-2.5 py-1 rounded-md">View</span>
      </div>

      {/* DYNAMIC LISTING PANEL */}
      <div className="space-y-3">
        {projects.map(proj => (
          <div 
            key={proj.projectId} 
            onClick={() => onSelectProject(proj.projectId)} 
            className="app-panel p-4 rounded-xl flex justify-between items-center cursor-pointer hover:bg-[#323238] transition-colors"
          >
            <div>
              <span className="font-medium text-sm block text-white">{proj.projectName}</span>
              
              {/* Optional conditional render for description */}
              {proj.projectDescription ? (
                <span className="text-xs text-gray-400 mt-1 block">{proj.projectDescription}</span>
              ) : (
                <span className="text-xs text-zinc-600 mt-1 block italic">No description added</span>
              )}
            </div>
            
            {/* ACTION BLOCK CONTAINER */}
            <div className="flex space-x-2" onClick={e => e.stopPropagation()}>
              <button 
                onClick={() => startEdit(proj)} 
                className="text-xs bg-[#121214] text-blue-400 px-2 py-1 rounded-md hover:bg-[#1e1e22]"
              >
                Edit
              </button>
              <button 
                onClick={() => setProjects(projects.filter(p => p.projectId !== proj.projectId))} 
                className="text-xs bg-[#121214] text-red-400 px-2 py-1 rounded-md hover:bg-[#1e1e22]"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
        
        {projects.length === 0 && (
          <p className="text-xs text-zinc-500 text-center py-4">No active projects configured.</p>
        )}
      </div>
    </div>
  );
}
