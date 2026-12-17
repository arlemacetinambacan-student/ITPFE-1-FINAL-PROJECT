/**
 * Request logger middleware.
 * Runs first so every request—including static assets, API routes, and 404s—is logged with status and latency.
 */
export const requestLogger = (req, res, next) => {
  const startMs = Date.now();

  res.on("finish", () => {
    const durationMs = Date.now() - startMs;
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} ${req.originalUrl} ${res.statusCode} ${durationMs}ms`);
  });

  next();
};
