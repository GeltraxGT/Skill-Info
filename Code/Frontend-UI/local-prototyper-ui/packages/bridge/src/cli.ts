import path from "node:path";
import os from "node:os";
import { BridgeServer } from "./server.js";

const port = parseInt(process.env.PORT || process.argv[2] || "4321", 10);
const publicUrl = process.env.PUBLIC_URL;
const persistDir =
  process.env.PERSIST_DIR ??
  (publicUrl
    ? "/data/sessions"
    : path.join(os.homedir(), ".prototyper-sessions"));

const server = new BridgeServer({ port, publicUrl, persistDir });

server.start().then((p) => {
  const base = publicUrl ?? `http://localhost:${p}`;
  console.log(`Prototyper Bridge running on ${base}`);
  console.log(`WebSocket: ${base.replace(/^http/, "ws")}/ws`);
  console.log(`Press Ctrl+C to stop`);
});

process.on("SIGINT", () => {
  server.stop();
  process.exit(0);
});
process.on("SIGTERM", () => {
  server.stop();
  process.exit(0);
});
