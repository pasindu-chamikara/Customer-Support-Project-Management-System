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
    return originalFetch(url, options);
  };
}
