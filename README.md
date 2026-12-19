# Field notes

A static site of nature notes. Notes are Markdown files in `content/`; `npm run build` renders them to plain HTML in `dist/`, which can be hosted anywhere.

## Develop

Requires Node.js 20 or newer.

```sh
npm ci
npm run build          # writes dist/
npm run preview        # serves dist/ on http://localhost:4173
```

`preview` only serves what is already in `dist/`: rebuild after editing a note. Change the port with `npm run preview -- --port 3000`.

## Add a note

Create `content/YYYY-MM-DD-slug.md`:

```md
---
title: My note
date: 2026-07-01
---

Text in Markdown.
```

## Tests

```sh
npm test
```
