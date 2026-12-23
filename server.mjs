import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = 3000;
const INDEX_PATH = path.join(__dirname, "index.html");
const FIREBASE_CFG_PATH = path.join(__dirname, "firebase-applet-config.json");

const server = http.createServer((req, res) => {
  const urlPath = (req.url || "/").split("?")[0];

  if (urlPath === "/" || urlPath === "/index.html") {
    fs.readFile(INDEX_PATH, (err, data) => {
      if (err) {
        res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Failed to load Reyhan Cake.");
        return;
      }
      res.writeHead(200, {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-cache"
      });
      res.end(data);
    });
    return;
  }

  if (urlPath === "/firebase-applet-config.json") {
    fs.readFile(FIREBASE_CFG_PATH, (err, data) => {
      if (err) {
        res.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify({ error: "Firebase config not found" }));
        return;
      }
      res.writeHead(200, {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-cache"
      });
      res.end(data);
    });
    return;
  }

  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Not found");
});

server.on("error", (err) => {
  if (err && err.code === "EADDRINUSE") {
    process.exit(0);
  }
  console.error(err);
  process.exit(1);
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Reyhan Cake listening on http://0.0.0.0:${PORT}`);
});
