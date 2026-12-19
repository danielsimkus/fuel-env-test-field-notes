import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { marked } from "marked";

export function parseNote(source, fileName) {
  const match = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) {
    throw new Error(`${fileName}: missing front matter`);
  }
  const meta = Object.fromEntries(
    match[1].split("\n").map((line) => {
      const [key, ...rest] = line.split(":");
      return [key.trim(), rest.join(":").trim()];
    }),
  );
  const slug = fileName.replace(/\.md$/, "");
  return { slug, title: meta.title, date: meta.date, html: marked.parse(match[2]) };
}

export async function loadNotes(contentDir) {
  const files = (await readdir(contentDir)).filter((f) => f.endsWith(".md")).sort().reverse();
  return Promise.all(files.map(async (f) => parseNote(await readFile(join(contentDir, f), "utf8"), f)));
}

const page = (title, body) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>${title}</title>
<link rel="stylesheet" href="/style.css"></head>
<body>${body}</body></html>
`;

export function renderIndex(notes, builtAt) {
  const items = notes
    .map((n) => `<li><a href="/notes/${n.slug}.html">${n.title}</a> <time>${n.date}</time></li>`)
    .join("\n");
  return page(
    "Field notes",
    `<h1>Field notes</h1><p id="summary">${notes.length} notes. Built ${builtAt}.</p><ul>${items}</ul>`,
  );
}

export function renderNote(note) {
  return page(note.title, `<p><a href="/">&larr; All notes</a></p><h1>${note.title}</h1><time>${note.date}</time>${note.html}`);
}
