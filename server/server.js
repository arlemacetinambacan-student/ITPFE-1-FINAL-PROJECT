/**
 * HTTP Server Entry Point (Activity 6).
 * Loads environment variables from .env before starting Express.
 */

import "dotenv/config";
import app from "./app.js";

const PORT = Number(process.env.PORT) || 3000;

app.listen(PORT, () => {
  console.log(`DOrSU CampusMart server running at http://localhost:${PORT}`);
});
