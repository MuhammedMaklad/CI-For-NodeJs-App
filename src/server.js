"use strict";

import express from "express";

export const app = express();
const PORT = 3000;

app.get("/health", (req, res) => {
  return res.status(200).json({
    msg: "Server is health",
  });
});

// Only start listening when not running under the test runner (Jest sets NODE_ENV=test)
if (process.env.NODE_ENV !== "test") {
  app.listen(PORT, () => {
    console.log(
      `[app]: The Application run using PROCESS ID: ${process.pid} on PORT ${PORT}\n, URL: http://localhost:${PORT}`,
    );
  });
}
