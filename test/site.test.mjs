import assert from "node:assert/strict";
import { test } from "node:test";
import { loadNotes, parseNote, renderIndex } from "../src/site.mjs";

test("parses front matter and markdown", () => {
  const note = parseNote("---\ntitle: Hi\ndate: 2026-01-01\n---\n\n**bold**", "2026-01-01-hi.md");
  assert.equal(note.slug, "2026-01-01-hi");
  assert.equal(note.title, "Hi");
  assert.match(note.html, /<strong>bold<\/strong>/);
});

test("rejects a note without front matter", () => {
  assert.throws(() => parseNote("just text", "x.md"), /missing front matter/);
});

test("index lists every note newest first", async () => {
  const notes = await loadNotes(new URL("../content/", import.meta.url).pathname);
  assert.equal(notes.length, 3);
  assert.equal(notes[0].title, "Solstice moth night");
  assert.match(renderIndex(notes, "now"), /3 notes\. Built now\./);
});
