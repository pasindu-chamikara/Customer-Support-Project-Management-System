import { Workspace, Space, Folder, List } from './workspace.model.js';
import { getDatabaseStatus } from '../../config/database.js';

// In-memory development hierarchical registry
const memoryWorkspaces = [
  {
    id: 'ws_primary',
    _id: 'ws_primary',
    name: 'Pixzora Core Workspace',
    slug: 'pixzora-core',
    isDefault: true,
    description: 'Primary engineering & operational workspace.',
    organisationId: 'org_pixzora_host',
  },
];

const memorySpaces = [
  {
    id: 'sp_engineering',
    _id: 'sp_engineering',
    workspaceId: 'ws_primary',
    name: 'Engineering',
    icon: 'Terminal',
    color: '#6366f1',
    order: 0,
  },
  {
    id: 'sp_product',
    _id: 'sp_product',
    workspaceId: 'ws_primary',
    name: 'Product & Design',
    icon: 'Layers',
    color: '#ec4899',
    order: 1,
  },
  {
    id: 'sp_support',
    _id: 'sp_support',
    workspaceId: 'ws_primary',
    name: 'Client Support & SLA',
    icon: 'LifeBuoy',
    color: '#f59e0b',
    order: 2,
  },
];

const memoryFolders = [
  {
    id: 'fld_sprints',
    _id: 'fld_sprints',
    spaceId: 'sp_engineering',
    name: 'Sprint Iterations',
    order: 0,
  },
  {
    id: 'fld_releases',
    _id: 'fld_releases',
    spaceId: 'sp_engineering',
    name: 'Releases & QA',
    order: 1,
  },
];

const memoryLists = [
  {
    id: 'lst_sprint_active',
    _id: 'lst_sprint_active',
    spaceId: 'sp_engineering',
    folderId: 'fld_sprints',
    name: 'Sprint 24 — Active',
    color: '#10b981',
    order: 0,
    taskCount: 14,
  },
  {
    id: 'lst_backlog',
    _id: 'lst_backlog',
    spaceId: 'sp_engineering',
    folderId: 'fld_sprints',
    name: 'Product Backlog',
    color: '#6366f1',
    order: 1,
    taskCount: 28,
  },
  {
    id: 'lst_bugs',
    _id: 'lst_bugs',
    spaceId: 'sp_engineering',
    folderId: 'fld_releases',
    name: 'Defects & Regression',
    color: '#ef4444',
    order: 0,
    taskCount: 5,
  },
  {
    id: 'lst_design_specs',
    _id: 'lst_design_specs',
    spaceId: 'sp_product',
    folderId: null,
    name: 'Design System & UI Specs',
    color: '#ec4899',
    order: 0,
    taskCount: 8,
  },
];

export class WorkspaceRepository {
  async getWorkspaces(organisationId = 'org_pixzora_host') {
    const isDbConnected = getDatabaseStatus().isConnected;
    if (isDbConnected) {
      return await Workspace.find({ organisationId, isDeleted: false });
    }
    return memoryWorkspaces.filter((w) => w.organisationId === organisationId);
  }

  async getHierarchy(workspaceId) {
    const isDbConnected = getDatabaseStatus().isConnected;

    if (isDbConnected) {
      const [workspace, spaces, folders, lists] = await Promise.all([
        Workspace.findById(workspaceId),
        Space.find({ workspaceId, isDeleted: false }).sort({ order: 1 }),
        Folder.find({ isDeleted: false }).sort({ order: 1 }),
        List.find({ isDeleted: false }).sort({ order: 1 }),
      ]);

      return this.buildTree(workspace, spaces, folders, lists);
    }

    const ws = memoryWorkspaces.find((w) => w.id === workspaceId || w._id === workspaceId) || memoryWorkspaces[0];
    const spaces = memorySpaces.filter((s) => s.workspaceId === (ws.id || ws._id));
    return this.buildTree(ws, spaces, memoryFolders, memoryLists);
  }

  buildTree(workspace, spaces, folders, lists) {
    const spacesWithChildren = spaces.map((space) => {
      const spaceId = String(space.id || space._id);
      const spaceFolders = folders
        .filter((f) => String(f.spaceId) === spaceId)
        .map((folder) => {
          const folderId = String(folder.id || folder._id);
          const folderLists = lists.filter((l) => String(l.folderId) === folderId);
          return {
            ...folder.toObject ? folder.toObject() : folder,
            lists: folderLists.map((l) => (l.toObject ? l.toObject() : l)),
          };
        });

      const directLists = lists.filter(
        (l) => String(l.spaceId) === spaceId && (!l.folderId || l.folderId === null)
      );

      return {
        ...space.toObject ? space.toObject() : space,
        folders: spaceFolders,
        directLists: directLists.map((l) => (l.toObject ? l.toObject() : l)),
      };
    });

    return {
      workspace: workspace.toObject ? workspace.toObject() : workspace,
      spaces: spacesWithChildren,
    };
  }

  async createSpace(data) {
    const isDbConnected = getDatabaseStatus().isConnected;
    if (isDbConnected) {
      const doc = new Space(data);
      return await doc.save();
    }
    const newSpace = {
      id: `sp_${Date.now()}`,
      _id: `sp_${Date.now()}`,
      ...data,
      order: memorySpaces.length,
    };
    memorySpaces.push(newSpace);
    return newSpace;
  }

  async createList(data) {
    const isDbConnected = getDatabaseStatus().isConnected;
    if (isDbConnected) {
      const doc = new List(data);
      return await doc.save();
    }
    const newList = {
      id: `lst_${Date.now()}`,
      _id: `lst_${Date.now()}`,
      ...data,
      taskCount: 0,
      order: memoryLists.length,
    };
    memoryLists.push(newList);
    return newList;
  }
}

export const workspaceRepository = new WorkspaceRepository();
