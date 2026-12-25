import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, rmSync, unlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { parsePublication, serializeJsonLd } from "../lib/publication";

const marker = "<!-- pro-only -->";
const article = (access: string, body: string) =>
  `---\ntitle: Example\naccess: ${access}\npublished: "2026-12-01"\n---\n${body}`;

test("reject ambiguous publication boundaries and non-YAML frontmatter", () => {
  for (const raw of [
    article("pro", "Missing boundary"),
    article("pro", [marker, marker].join("\n")),
    article("free", "Preview\n" + marker + "\nRestricted"),
    article("typo", "Unknown visibility"),
    "---\ntitle: Missing access\n---\nBody",
    "---js\ntitle: Not YAML\n---\nBody",
  ]) assert.throws(() => parsePublication(raw));
  const literal = "Example: `" + marker + "`";
  assert.equal(parsePublication(article("free", literal)).content, literal);
  const crlf = article("pro", `Public\n${marker}\nHidden`).replaceAll("\n", "\r\n");
  assert.equal(parsePublication(crlf).content.trim(), "Public");
});

test("JSON-LD cannot close its containing script block", () => {
  const data = { headline: "</script> & <notes>" };
  const encoded = serializeJsonLd(data);
  assert.equal(encoded.includes("<"), false);
  assert.deepEqual(JSON.parse(encoded), data);
});

test("public render, TOC, feeds and both search paths exclude protected text", async (t) => {
  const cwd = process.cwd();
  const dir = mkdtempSync(path.join(tmpdir(), "blog-content-"));
  process.chdir(dir);
  t.after(() => {
    process.chdir(cwd);
    rmSync(dir, { recursive: true, force: true });
  });
  mkdirSync("content/blog", { recursive: true });
  writeFileSync("content/projects.json", "[]");
  writeFileSync("content/models.json", "[]");
  const body = [
    "## Preview",
    '<p style="display:none">Public</p>',
    '<img src="https://example.invalid/remote.jpg">',
    '<img src="/images/example.jpg" alt="local">',
    marker,
    "## PrivateHeading",
    "PrivateBody",
  ].join("\n");
  writeFileSync("content/blog/example.md", article("pro", body));

  const { getArticleBySlug } = await import("../lib/content");
  const { publicSearchEntries } = await import("../lib/search-index");
  const { GET: api } = await import("../app/api/search/route");
  const { GET: rss } = await import("../app/rss.xml/route");
  const { GET: llms } = await import("../app/llms.txt/route");
  const page = getArticleBySlug("blog", "example");
  assert.ok(page?.isTruncatedForPaywall);
  assert.match(page.html, /Public/);
  assert.match(page.html, /\/images\/example.jpg/);
  assert.doesNotMatch(page.html, /remote.jpg|display:none/);
  assert.deepEqual(page.toc, [{ id: "preview", title: "Preview", level: 2 }]);
  assert.equal(getArticleBySlug("blog", "subdir/example"), null);
  const output = [JSON.stringify(page), JSON.stringify(publicSearchEntries()), await rss().text(), await llms().text()];
  for (const value of output) assert.doesNotMatch(value, /PrivateBody|PrivateHeading/);
  const res = api(new Request("http://localhost/api/search?q=PrivateBody"));
  assert.deepEqual(await res.json(), { results: [] });
});

test("health returns only a status, retries after local initialization failure", async (t) => {
  const cwd = process.cwd();
  const dir = mkdtempSync(path.join(tmpdir(), "blog-health-"));
  const url = process.env.DATABASE_URL;
  delete process.env.DATABASE_URL;
  process.chdir(dir);
  t.after(() => {
    process.chdir(cwd);
    if (url !== undefined) process.env.DATABASE_URL = url;
    rmSync(dir, { recursive: true, force: true });
  });
  // A file blocks creation of the SQLite directory, without connecting to Neon.
  writeFileSync(".data", "");
  const { GET } = await import("../app/api/health/route");
  const failed = await GET();
  assert.equal(failed.status, 503);
  assert.equal(failed.headers.get("Cache-Control"), "no-store");
  assert.deepEqual(await failed.json(), { status: "error" });
  unlinkSync(".data");
  const healthy = await GET();
  assert.equal(healthy.status, 200);
  assert.deepEqual(await healthy.json(), { status: "ok" });
});
