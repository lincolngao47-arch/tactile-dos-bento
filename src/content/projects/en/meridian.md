---
slugKey: meridian
locale: en
order: 1
title: Meridian
tagline: A local-first research canvas connecting Markdown notes, web clippings, and structured AI synthesis.
category: Local-First AI
year: "2026"
status: Live
role: Creator · Design & Engineering
stack: ["TypeScript", "SQLite", "Web Workers", "Local Markdown"]
featured: true
liveUrl: https://linmo.dev
repoUrl: https://github.com
domainPreview: meridian.app
---

## Why I built Meridian

Research tools tend to force a false choice: either drop everything into a walled cloud workspace where your files are locked behind proprietary blocks, or scatter half-finished notes across plain folders with no visual overview.

**Meridian** bridges both worlds. Every note, citation, and synthesis card lives as a plain Markdown file on your disk, indexed locally with SQLite FTS5 so instant search works offline.

## Core design decisions

- **File-first durability:** Open your Meridian folder in any text editor and every link, frontmatter field, and quote remains cleanly readable.
- **Explicit AI boundaries:** Synthesis agents propose candidate connections and summaries in a review tray—nothing overwrites your notes silently.
- **Keyboard-first triage:** Command palette (`⌘K`), single-key archive shortcuts, and tactile spatial cards keep long research sessions calm.

## Architecture notes

The canvas renders over an indexed viewport graph while delegating embedding comparisons and backlink scans to a background Web Worker. Initial load stays under 120ms even with 4,000+ local notes.
