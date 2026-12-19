// Serves the built site from dist/. Usage: npm run preview -- [--port 4173] [--host 0.0.0.0]
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";
import { parseArgs } from "node:util";

const { values } = parseArgs({
  options: { port: { type: "string", default: "4173" }, host: { type: "string", default: "0.0.0.0" } },
});
const root = new URL("../dist/", import.meta.url).pathname;
if (!existsSync(join(root, "index.html"))) {
  console.error("dist/ is empty. Run `npm run build` first.");
  process.exit(1);
}

const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript" };
createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  let file = normalize(join(root, path));
  if (!file.startsWith(root)) {
    res.writeHead(403).end();
    return;
  }
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
  if (!existsSync(file)) {
    res.writeHead(404, { "content-type": "text/plain" }).end("Not found");
    return;
  }
  res.writeHead(200, { "content-type": types[extname(file)] ?? "application/octet-stream" });
  createReadStream(file).pipe(res);
}).listen(Number(values.port), values.host, () => {
  console.log(`Serving dist/ on http://${values.host}:${values.port}`);
});
