// Local preview: the new homepage from _home/dist, everything else (other pages, images, js) from the repo root.
import { createServer } from "node:http";
import { createReadStream, existsSync, statSync } from "node:fs";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const here = fileURLToPath(new URL(".", import.meta.url));
const roots = [join(here, "dist"), join(here, "..")];
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".ico": "image/x-icon", ".woff2": "font/woff2", ".mp4": "video/mp4", ".webm": "video/webm", ".xml": "application/xml", ".txt": "text/plain", ".md": "text/markdown; charset=utf-8", ".jsonl": "application/jsonl", ".gz": "application/gzip" };

createServer((req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (path.split("/").some((p) => p.startsWith(".") && p !== ".well-known")) { res.writeHead(404).end(); return; }
  for (const root of roots) {
    let file = join(root, path);
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
    if (!existsSync(file)) continue;
    const size = statSync(file).size, type = TYPES[extname(file)] || "application/octet-stream";
    const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || "");
    if (range) {
      const start = +range[1], end = range[2] ? Math.min(+range[2], size - 1) : size - 1;
      res.writeHead(206, { "Content-Type": type, "Content-Range": `bytes ${start}-${end}/${size}`, "Content-Length": end - start + 1, "Accept-Ranges": "bytes" });
      createReadStream(file, { start, end }).pipe(res);
    } else {
      res.writeHead(200, { "Content-Type": type, "Content-Length": size, "Accept-Ranges": "bytes" });
      createReadStream(file).pipe(res);
    }
    return;
  }
  res.writeHead(404, { "Content-Type": TYPES[".html"] });
  createReadStream(join(here, "dist/404.html")).pipe(res);
}).listen(+process.env.PORT || 4174, "127.0.0.1", () => console.log(`http://localhost:${process.env.PORT || 4174}`));
