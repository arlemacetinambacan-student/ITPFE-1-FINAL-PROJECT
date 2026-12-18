/**
 * Vercel Serverless Function entrypoint.
 * Re-exports the Express application so all /api/* routes run on Vercel
 * while Vercel serves static frontend files from public/.
 */

import app from "../server/app.js";

export default app;
