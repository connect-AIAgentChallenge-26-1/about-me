import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const readText = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

test("about page exposes the core portfolio content", async () => {
  const html = await readText("index.html");

  assert.match(html, /최재원/);
  assert.match(html, /Jaewon/);
  assert.match(html, /Frontend/);
  assert.match(html, /Agentic Engineering/);
  assert.match(html, /전남대학교/);
  assert.match(html, /Semicolon/);
  assert.match(html, /카카오테크 캠퍼스/);
  assert.match(html, /https:\/\/github\.com\/ppre1ude/);
  assert.match(html, /https:\/\/velog\.io\/@ppre1ude\/posts/);
});

test("about page links its stylesheet and main sections", async () => {
  const html = await readText("index.html");

  assert.match(html, /<link[^>]+href="styles\.css"/);
  assert.match(html, /id="profile"/);
  assert.match(html, /id="work"/);
  assert.match(html, /id="projects"/);
  assert.match(html, /alt="최재원 프로필 사진"/);
});

test("stylesheet includes responsive and accessible interaction states", async () => {
  const css = await readText("styles.css");

  assert.match(css, /@media\s*\(max-width:\s*720px\)/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /grid-template-columns/);
  assert.match(css, /prefers-reduced-motion/);
});
