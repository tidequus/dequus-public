import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { server } from "../server.js";

let base;
before(async () => {
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => server.close());

test("serves the page and every local file it uses", async () => {
  const html = await (await fetch(base)).text();
  const css = await (await fetch(`${base}/style.css`)).text();
  const links = [...html.matchAll(/(?:src|href)="(\/[^"]*)"/g), ...css.matchAll(/url\("([^"]+)"\)/g)].map((m) => m[1]);
  assert.ok(links.length > 5);
  for (const link of links) assert.equal((await fetch(base + link)).status, 200, link);
});

test("member routes always need a session", async () => {
  for (const path of ["/v0/staff", "/v0/notes/1"]) assert.equal((await fetch(base + path)).status, 401, path);
  assert.equal((await fetch(`${base}/v0/health`)).status, 200);
});

test("other files are not served", async () => {
  for (const path of ["/server.js", "/db/schema.sql", "/.git/config", "/constructor"]) assert.equal((await fetch(base + path)).status, 404, path);
});
