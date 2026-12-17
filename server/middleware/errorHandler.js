/**
 * Centralized Express error-handling middleware (4 parameters required by Express).
 * Runs last in the pipeline to convert thrown errors into consistent JSON responses.
 */
export const errorHandler = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  // Handle malformed JSON passed to express.json()
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ error: "Invalid JSON payload in request body." });
  }

  const status = Number.isInteger(err.status) ? err.status : 500;
  const message =
    status >= 500
      ? "Internal server error. Please try again later."
      : err.message || "Request could not be processed.";

  if (status >= 500) {
    console.error("[Server Error]", err);
  }

  return res.status(status).json({ error: message });
};
