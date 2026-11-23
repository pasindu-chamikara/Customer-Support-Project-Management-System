import '@testing-library/jest-dom';

// Provide mock fetch for jsdom test suite
if (typeof global.fetch === 'function') {
  const originalFetch = global.fetch;
  global.fetch = async (url, options) => {
    if (typeof url === 'string') {
      if (url.includes('/health/ready')) {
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
      if (url.includes('/auth/me')) {
        return {
          ok: true,
          status: 200,
          json: async () => ({
            success: true,
            data: { user: null },
          }),
        };
      }
      if (url.includes('/roles')) {
        return {
          ok: true,
          status: 200,
          json: async () => ({
            success: true,
            data: [
              { code: 'SUPER_ADMIN', name: 'Super Admin', permissions: ['ALL'] },
              { code: 'DEVELOPER', name: 'Developer', permissions: ['TASKS_WRITE'] },
            ],
          }),
        };
      }
      if (url.includes('/users')) {
        return {
          ok: true,
          status: 200,
          json: async () => ({
            success: true,
            data: [],
          }),
        };
      }
      if (url.includes('/workspaces')) {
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
      if (url.includes('/projects')) {
        return {
          ok: true,
          status: 200,
          json: async () => ({
            success: true,
            data: [{ id: '1', key: 'PX', name: 'Pixzora Platform', status: 'ACTIVE' }],
          }),
        };
      }
    }
    return originalFetch(url, options);
  };
}
