import { app } from "./app.js";
import { config } from "./config.js";

const server = app.listen(config.API_PORT, () => {
  console.log(\`VYRO API listening on port \${config.API_PORT}\`);
});

const shutdown = (signal: string) => {
  console.log(\`Received \${signal}; closing VYRO API.\`);
  server.close((error) => {
    if (error) {
      console.error("API shutdown failed:", error);
      process.exitCode = 1;
    }
  });
};

process.once("SIGINT", () => shutdown("SIGINT"));
process.once("SIGTERM", () => shutdown("SIGTERM"));
