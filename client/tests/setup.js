import '@testing-library/jest-dom';

// Provide mock fetch for jsdom test suite
if (typeof global.fetch === 'function') {
  const originalFetch = global.fetch;
  global.fetch = async (url, options) => {
    if (typeof url === 'string' && url.includes('/health/ready')) {
      return {
        ok: true,
        status: 200,
        json: async () => ({
          success: true,
          data: {
            status: 'UP',
            uptimeSeconds: 10,
            dependencies: { database: { state: 'CONNECTED' } },
            system: { nodeVersion: 'v22.22.0', memoryUsageMb: { heapUsed: '25.00' } },
          },
        }),
      };
    }
    if (typeof url === 'string' && url.includes('/workspaces')) {
      return {
        ok: true,
        status: 200,
        json: async () => ({
          success: true,
          data: {
            workspace: { id: 'ws_primary', name: 'Pixzora Core Workspace' },
            spaces: [
              {
                id: 'sp_engineering',
                name: 'Engineering',
                icon: 'Terminal',
                color: '#6366f1',
                folders: [{ id: 'fld_sprints', name: 'Sprint Iterations', lists: [{ id: 'lst_1', name: 'Sprint 24', taskCount: 5 }] }],
                directLists: [],
              },
            ],
          },
        }),
      };
    }
    if (typeof url === 'string' && url.includes('/projects')) {
      return {
        ok: true,
        status: 200,
        json: async () => ({
          success: true,
          data: [{ id: '1', key: 'PX', name: 'Pixzora Platform', status: 'ACTIVE' }],
        }),
      };
    }
    return originalFetch(url, options);
  };
}
