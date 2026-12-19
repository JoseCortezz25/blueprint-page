import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { URL } from "node:url";

test("the production homepage preserves its content and emitted stylesheet", async () => {
  const html = await readFile(
    new URL("../dist/index.html", import.meta.url),
    "utf8",
  );

  assert.match(html, /<html[^>]+lang="en"/);
  assert.match(html, /<title>Astro \+ shadcn\/ui<\/title>/);
  assert.match(html, /You're ready to build\./);
  const stylesheet = html.match(/href="([^"]+\.css)"/);
  assert.ok(stylesheet, "the page must reference its built stylesheet");
  const css = await readFile(
    new URL(`../dist${stylesheet[1]}`, import.meta.url),
    "utf8",
  );
  assert.match(css, /--background:/);
  assert.match(css, /\.text-3xl/);
});
