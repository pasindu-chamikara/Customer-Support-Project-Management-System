import { createApp } from '../server/src/app.js';
import { connectDatabase } from '../server/src/config/database.js';

let dbPromise = null;
const app = createApp();

export default async function handler(req, res) {
  if (!dbPromise) {
    dbPromise = connectDatabase().catch(() => {
      // Fallback to in-memory mode if MongoDB URI is not configured or unreachable
    });
  }
  await dbPromise;
  return app(req, res);
}
