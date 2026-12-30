import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { pathToFileURL } from "node:url";
import { handleApi } from "./api/routes.js";

const HTML = "text/html; charset=utf-8";
const CSS = "text/css; charset=utf-8";
const JS = "text/javascript; charset=utf-8";
const WEBP = "image/webp";

// Only these files are served, so a request can never reach other paths.
const FILES = {
  "/": ["index.html", HTML],
  "/style.css": ["style.css", CSS],
  "/app.js": ["app.js", JS],
  "/images/hero.webp": ["images/hero.webp", WEBP],
  "/images/office.webp": ["images/office.webp", WEBP],
  "/images/symbol.webp": ["images/symbol.webp", WEBP],
  "/images/card-orange.webp": ["images/card-orange.webp", WEBP],
  "/images/card-mint.webp": ["images/card-mint.webp", WEBP],
  "/images/card-violet.webp": ["images/card-violet.webp", WEBP],
};

export const server = createServer(async (req, res) => {
  const path = req.url.split("?")[0];
  if (path.startsWith("/v0/")) {
    const { status, body } = handleApi(req.method, path);
    res.writeHead(status, { "Content-Type": "application/json" }).end(JSON.stringify(body));
    return;
  }
  const entry = Object.hasOwn(FILES, path) ? FILES[path] : undefined;
  if (!entry || req.method !== "GET") {
    res.writeHead(404, { "Content-Type": "text/plain" }).end("Not found");
    return;
  }
  try {
    const body = await readFile(new URL(`./web/${entry[0]}`, import.meta.url));
    res.writeHead(200, { "Content-Type": entry[1] }).end(body);
  } catch (error) {
    console.error(error);
    res.writeHead(500, { "Content-Type": "text/plain" }).end("Server error");
  }
});

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT) || 3000;
  server.listen(port, "127.0.0.1", () => console.log(`http://127.0.0.1:${port}`));
}
