/**
 * HTTP Server Entry Point (Activity 5).
 */

import app from "./app.js";

const PORT = Number(process.env.PORT) || 3000;

app.listen(PORT, () => {
  console.log(`DOrSU CampusMart server running at http://localhost:${PORT}`);
});
