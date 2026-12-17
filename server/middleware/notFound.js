/**
 * 404 Not Found middleware.
 * Runs after static files and all mounted API routers so unmatched paths return a clean 404 JSON response.
 */
export const notFoundHandler = (req, res) => {
  res.status(404).json({
    error: `Resource not found: ${req.method} ${req.originalUrl}`,
  });
};
