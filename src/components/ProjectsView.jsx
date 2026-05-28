import React, { useState } from 'react';

export default function ProjectsView({ onSelectProject, projects, onAddProject, onEditProject, onDeleteProject }) {
  const [isCreating, setIsCreating] = useState(false); // Controls only the top creation panel
  const [editingId, setEditingId] = useState(null);    // Tracks which specific card is being edited inline
  
  // State buffers for form entries
  const [createForm, setCreateForm] = useState({ projectName: '', projectDescription: '' });
  const [editForm, setEditForm] = useState({ projectName: '', projectDescription: '' });

  // Handle creating a brand new project from the top button
  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    console.log('edit', createForm)
    await onAddProject(createForm.projectName, createForm.projectDescription);
    setCreateForm({ projectName: '', projectDescription: '' });
    setIsCreating(false);
  };

  // Handle saving an existing project inline
  const handleEditSubmit = async (e, projectId) => {
    e.preventDefault();
    await onEditProject(projectId, editForm.projectName, editForm.projectDescription);
    setEditingId(null);
  };

  const startEdit = (e, proj) => {
    e.stopPropagation(); // Prevents jumping into the project's task list view
    setEditingId(proj.projectId);
    setEditForm({ projectName: proj.projectName, projectDescription: proj.projectDescription || '' });
  };

  return (
    <div className="animate-in fade-in duration-200">
      {/* HEADER ROW */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-semibold">Projects</h1>
        {!isCreating && (
          <button 
            onClick={() => { setCreateForm({ projectName: '', projectDescription: '' }); setIsCreating(true); }} 
            className="primary text-xs py-1.5 px-3"
          >
            + Add Project
          </button>
        )}
      </div>

      {/* TOP CREATION FORM ONLY */}
      {isCreating && (
        <form onSubmit={handleCreateSubmit} className="app-panel p-4 rounded-xl mb-6 space-y-3">
          <h3 className="text-xs font-bold text-gray-500 uppercase">Create New Project Blueprint</h3>
          <input 
            type="text" 
            placeholder="Project Name" 
            required 
            value={createForm.projectName} 
            onChange={e => setCreateForm({...createForm, projectName: e.target.value})} 
            className="w-full text-sm bg-[#121214]" 
          />
          <input 
            type="text" 
            placeholder="Project Description (Optional)" 
            value={createForm.projectDescription} 
            onChange={e => setCreateForm({...createForm, projectDescription: e.target.value})} 
            className="w-full text-sm bg-[#121214]" 
          />
          <div className="flex justify-end space-x-2">
            <button type="button" onClick={() => setIsCreating(false)} className="text-xs bg-[#121214] text-gray-400 px-3 py-1.5 rounded-lg">Cancel</button>
            <button type="submit" className="primary text-xs py-1.5 px-3">Create Project</button>
          </div>
        </form>
      )}

      {/* UNASSIGNED BLUEPRINT ROW */}
      <div onClick={() => onSelectProject("")} className="app-panel p-4 rounded-xl flex justify-between items-center cursor-pointer border border-dashed border-zinc-700 hover:border-zinc-500 transition-colors mb-3">
        <div>
          <span className="font-medium text-sm block text-zinc-400">📥 Unassigned Tasks</span>
          <span className="text-xs text-zinc-500 mt-1 block">Tasks outside of projects.</span>
        </div>
        <span className="text-xs bg-[#121214] text-zinc-400 px-2.5 py-1 rounded-md">View</span>
      </div>

      {/* PROJECTS FEED DISPLAY CONTAINER */}
      <div className="space-y-3">
        {projects.map(proj => (
          <div key={proj.projectId}>
            {editingId === proj.projectId ? (
              
              /* TRUE INLINE EDIT MODE (Stays exactly where it sits in the list) */
              <form onSubmit={(e) => handleEditSubmit(e, proj.projectId)} className="app-panel p-4 rounded-xl space-y-3 shadow-lg">
                <h3 className="text-xs font-bold text-gray-500 uppercase">Modify Project Details</h3>
                <input 
                  type="text" 
                  value={editForm.projectName} 
                  onChange={e => setEditForm({...editForm, projectName: e.target.value})} 
                  className="w-full text-sm bg-[#121214] border-none" 
                  required
                />
                <input 
                  type="text" 
                  value={editForm.projectDescription} 
                  onChange={e => setEditForm({...editForm, projectDescription: e.target.value})} 
                  className="w-full text-sm bg-[#121214] border-none" 
                  placeholder="Project Description (Optional)"
                />
                <div className="flex justify-end space-x-2 pt-2 border-t border-[#3f3f46]">
                  <button type="button" onClick={() => setEditingId(null)} className="text-xs bg-[#2b2b32] text-gray-400 px-3 py-1.5 rounded-lg">Cancel</button>
                  <button type="submit" className="text-xs bg-blue-600 text-white font-bold px-4 py-1.5 rounded-lg shadow">Save Project</button>
                </div>
              </form>

            ) : (

              /* STANDARD LIST CARD VIEW */
              <div 
                onClick={() => onSelectProject(proj.projectId)} 
                className="app-panel p-4 rounded-xl flex justify-between items-center cursor-pointer hover:bg-[#323238] transition-colors"
              >
                <div>
                  <span className="font-medium text-sm block text-white">{proj.projectName}</span>
                  <span className="text-xs text-gray-400 mt-1 block">
                    {proj.projectDescription || <span className="italic text-zinc-600">No description</span>}
                  </span>
                </div>
                <div className="flex space-x-2" onClick={e => e.stopPropagation()}>
                  <button onClick={(e) => startEdit(e, proj)} className="text-xs bg-[#121214] text-blue-400 px-2 py-1 rounded-md hover:bg-[#1e1e22]">Edit</button>
                  <button onClick={() => onDeleteProject(proj.projectId)} className="text-xs bg-[#121214] text-red-400 px-2 py-1 rounded-md hover:bg-[#1e1e22]">Delete</button>
                </div>
              </div>

            )}
          </div>
        ))}
        
        {projects.length === 0 && !isCreating && (
          <p className="text-xs text-zinc-500 text-center py-6 italic">No active projects configured.</p>
        )}
      </div>
    </div>
  );
}
