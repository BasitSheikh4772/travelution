/**
 * Startup file for cPanel "Setup Node.js App" (Phusion Passenger) or any plain Node host:
 *   NODE_ENV=production node server.js
 * Run `npm run build` first. Passenger supplies the port/socket automatically.
 */
const { createServer } = require("node:http");
const next = require("next");

const port = Number(process.env.PORT) || 3000;
const app = next({ dev: false, hostname: "0.0.0.0", port });
const handle = app.getRequestHandler();

app
  .prepare()
  .then(() => {
    createServer((req, res) => handle(req, res)).listen(port, () => {
      console.log(`Travelution ready (port ${port})`);
    });
  })
  .catch((err) => {
    console.error("Failed to start:", err);
    process.exit(1);
  });
