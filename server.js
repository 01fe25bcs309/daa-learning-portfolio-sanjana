import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;
const HOST = "0.0.0.0";

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
};

const ROOT_FILES = new Set([
  "/index.html",
  "/styles.css",
  "/data.js",
  "/script.js",
]);

function resolveSafePath(urlPath) {
  const cleanPath = decodeURIComponent(urlPath.split("?")[0]);
  const target = cleanPath === "/" ? "/index.html" : cleanPath;

  if (ROOT_FILES.has(target)) {
    return path.join(__dirname, target.slice(1));
  }

  if (target.startsWith("/public/")) {
    const resolved = path.resolve(__dirname, "." + target);
    const publicDir = path.resolve(__dirname, "public");
    if (resolved.startsWith(publicDir + path.sep)) {
      return resolved;
    }
  }

  if (target.startsWith("/assets/")) {
    const resolved = path.resolve(__dirname, "public" + target);
    const publicAssetsDir = path.resolve(__dirname, "public", "assets");
    if (resolved.startsWith(publicAssetsDir + path.sep)) {
      return resolved;
    }
  }

  return null;
}

const server = http.createServer((req, res) => {
  const method = req.method || "GET";
  if (method !== "GET" && method !== "HEAD") {
    res.writeHead(405, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Method Not Allowed");
    return;
  }

  let filePath = resolveSafePath(req.url || "/");
  if (!filePath || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    // Fallback to index.html for unknown HTML navigation routes
    const accept = req.headers.accept || "";
    if (accept.includes("text/html")) {
      filePath = path.join(__dirname, "index.html");
    } else {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not Found");
      return;
    }
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || "application/octet-stream";

  res.writeHead(200, { "Content-Type": contentType });
  if (method === "HEAD") {
    res.end();
    return;
  }
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, HOST, () => {
  console.log(`Static HTML/CSS/JS server running at http://${HOST}:${PORT}`);
});
