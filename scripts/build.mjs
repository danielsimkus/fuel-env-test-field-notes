import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { loadNotes, renderIndex, renderNote } from "../src/site.mjs";

const out = new URL("../dist/", import.meta.url);
const notes = await loadNotes(new URL("../content/", import.meta.url).pathname);

await rm(out, { recursive: true, force: true });
await mkdir(new URL("notes/", out), { recursive: true });
await cp(new URL("../src/style.css", import.meta.url), new URL("style.css", out));
await writeFile(new URL("index.html", out), renderIndex(notes, new Date().toISOString()));
for (const note of notes) {
  await writeFile(new URL(`notes/${note.slug}.html`, out), renderNote(note));
}
console.log(`Built ${notes.length} notes into dist/`);
