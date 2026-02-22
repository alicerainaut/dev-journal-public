# Dev Journal

- A personal journal built with Next.js 16,
  TypeScript, and Tailwind CSS
- Entries are stored as markdown files with YAML
  frontmatter
- First intended as a dev journal, can really be used for any type of journaling!

## Getting Started

```bash
npm install
npm run dev

Open http://localhost:3000.

Writing Entries

Entries live in the entries/ directory as markdown
files:

YYYY-MM-DD-slug.md

With frontmatter:

---
title: "My Entry Title"
date: "2026-03-08"
tags: ["nextjs", "learning"]
---

Your content here...

Or create entries directly from the UI at
/entries/new.

Stack

- Framework: Next.js 16 (App Router)
- Language: TypeScript
- Styling: Tailwind CSS v4
- Storage: Markdown files with gray-matter
- Editor: @uiw/react-md-editor
```
