import React, { useState, useEffect } from 'react';
import { 
  ChevronDown, 
  ChevronRight, 
  Folder, 
  List as ListIcon, 
  Plus, 
  Hash, 
  Star, 
  Clock, 
  ChevronLeft,
  SlidersHorizontal,
  Layers,
  Terminal,
  LifeBuoy
} from 'lucide-react';
import { WorkspaceSwitcher } from './WorkspaceSwitcher.jsx';
import { ApiClient } from '../../services/apiClient.js';
import { useNavigate } from 'react-router-dom';

export const SecondarySidebar = ({ isCollapsed, onToggleCollapse }) => {
  const [hierarchy, setHierarchy] = useState(null);
  const [expandedSpaces, setExpandedSpaces] = useState({ sp_engineering: true });
  const [expandedFolders, setExpandedFolders] = useState({ fld_sprints: true });
  const [activeListId, setActiveListId] = useState('lst_sprint_active');
  const navigate = useNavigate();

  useEffect(() => {
    ApiClient.get('/workspaces/ws_primary/hierarchy')
      .then((res) => {
        if (res.data) setHierarchy(res.data);
      })
      .catch((err) => console.error('Failed to load workspace hierarchy:', err));
  }, []);

  const toggleSpace = (spaceId) => {
    setExpandedSpaces((prev) => ({ ...prev, [spaceId]: !prev[spaceId] }));
  };

  const toggleFolder = (folderId) => {
    setExpandedFolders((prev) => ({ ...prev, [folderId]: !prev[folderId] }));
  };

  const getSpaceIcon = (iconName) => {
    switch (iconName) {
      case 'Terminal': return Terminal;
      case 'Layers': return Layers;
      case 'LifeBuoy': return LifeBuoy;
      default: return Folder;
    }
  };

  if (isCollapsed) {
    return (
      <div className="w-12 bg-slate-900 border-r border-slate-800 flex flex-col items-center py-3 select-none shrink-0">
        <button
          onClick={onToggleCollapse}
          title="Expand workspace explorer"
          className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 border-r border-slate-800 flex flex-col shrink-0 select-none font-sans">
      {/* Top: Workspace Switcher */}
      <div className="p-3 border-b border-slate-800 bg-slate-950/40 flex items-center justify-between gap-2">
        <div className="flex-1 min-w-0">
          <WorkspaceSwitcher currentWorkspaceName={hierarchy?.workspace?.name} />
        </div>
        <button
          onClick={onToggleCollapse}
          title="Collapse explorer"
          className="p-1 rounded-md text-slate-500 hover:text-white hover:bg-slate-800 transition cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
      </div>

      {/* Pinned Favorites & Quick Locations */}
      <div className="p-3 border-b border-slate-800/80 space-y-1 text-xs">
        <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider px-2 py-1 flex items-center gap-1.5">
          <Star className="w-3 h-3 text-amber-400" />
          <span>Favorites</span>
        </div>

        <button
          onClick={() => {
            setActiveListId('lst_sprint_active');
            navigate('/app/projects');
          }}
          className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-left transition cursor-pointer ${
            activeListId === 'lst_sprint_active' ? 'bg-slate-800 text-white font-medium' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
          <span className="truncate">Sprint 24 — Active</span>
        </button>

        <button
          onClick={() => {
            setActiveListId('lst_bugs');
            navigate('/app/projects');
          }}
          className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-left transition cursor-pointer ${
            activeListId === 'lst_bugs' ? 'bg-slate-800 text-white font-medium' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0" />
          <span className="truncate">Defects & Regression</span>
        </button>
      </div>

      {/* Hierarchical Spaces Tree */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2 text-xs">
        <div className="flex items-center justify-between px-2 py-1">
          <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
            Spaces & Lists
          </span>
          <button
            onClick={() => navigate('/app/projects')}
            className="p-1 text-slate-400 hover:text-white hover:bg-slate-800 rounded transition"
            title="Create Space"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        {hierarchy?.spaces?.map((space) => {
          const SpaceIcon = getSpaceIcon(space.icon);
          const isSpaceOpen = Boolean(expandedSpaces[space.id || space._id]);

          return (
            <div key={space.id || space._id} className="space-y-0.5">
              {/* Space Header Row */}
              <div
                onClick={() => toggleSpace(space.id || space._id)}
                className="flex items-center justify-between px-2 py-1.5 rounded-md hover:bg-slate-800/70 text-slate-200 cursor-pointer font-medium transition"
              >
                <div className="flex items-center gap-2 truncate">
                  {isSpaceOpen ? <ChevronDown className="w-3 h-3 text-slate-400" /> : <ChevronRight className="w-3 h-3 text-slate-400" />}
                  <SpaceIcon className="w-3.5 h-3.5 shrink-0" style={{ color: space.color }} />
                  <span className="truncate">{space.name}</span>
                </div>
              </div>

              {/* Space Children (Folders and Direct Lists) */}
              {isSpaceOpen && (
                <div className="pl-4 space-y-0.5 border-l border-slate-800 ml-3">
                  {/* Folders */}
                  {space.folders?.map((folder) => {
                    const isFolderOpen = Boolean(expandedFolders[folder.id || folder._id]);
                    return (
                      <div key={folder.id || folder._id} className="space-y-0.5">
                        <div
                          onClick={() => toggleFolder(folder.id || folder._id)}
                          className="flex items-center gap-1.5 px-2 py-1 rounded hover:bg-slate-800/60 text-slate-300 cursor-pointer transition"
                        >
                          {isFolderOpen ? <ChevronDown className="w-2.5 h-2.5 text-slate-400" /> : <ChevronRight className="w-2.5 h-2.5 text-slate-400" />}
                          <Folder className="w-3 h-3 text-slate-400 shrink-0" />
                          <span className="truncate font-normal">{folder.name}</span>
                        </div>

                        {/* Lists inside Folder */}
                        {isFolderOpen && (
                          <div className="pl-4 space-y-0.5 border-l border-slate-800 ml-2">
                            {folder.lists?.map((list) => {
                              const listId = list.id || list._id;
                              const isSelected = activeListId === listId;
                              return (
                                <button
                                  key={listId}
                                  onClick={() => {
                                    setActiveListId(listId);
                                    navigate('/app/projects');
                                  }}
                                  className={`w-full flex items-center justify-between px-2 py-1 rounded text-left transition cursor-pointer ${
                                    isSelected ? 'bg-brand-600 text-white font-medium' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                                  }`}
                                >
                                  <div className="flex items-center gap-1.5 truncate">
                                    <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: list.color }} />
                                    <span className="truncate">{list.name}</span>
                                  </div>
                                  {list.taskCount > 0 && (
                                    <span className={`text-[10px] px-1 rounded ${isSelected ? 'bg-brand-700 text-brand-100' : 'bg-slate-800 text-slate-400'}`}>
                                      {list.taskCount}
                                    </span>
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}

                  {/* Direct Lists in Space */}
                  {space.directLists?.map((list) => {
                    const listId = list.id || list._id;
                    const isSelected = activeListId === listId;
                    return (
                      <button
                        key={listId}
                        onClick={() => {
                          setActiveListId(listId);
                          navigate('/app/projects');
                        }}
                        className={`w-full flex items-center justify-between px-2 py-1 rounded text-left transition cursor-pointer ${
                          isSelected ? 'bg-brand-600 text-white font-medium' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                        }`}
                      >
                        <div className="flex items-center gap-1.5 truncate">
                          <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: list.color }} />
                          <span className="truncate">{list.name}</span>
                        </div>
                        {list.taskCount > 0 && (
                          <span className={`text-[10px] px-1 rounded ${isSelected ? 'bg-brand-700 text-brand-100' : 'bg-slate-800 text-slate-400'}`}>
                            {list.taskCount}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
};
