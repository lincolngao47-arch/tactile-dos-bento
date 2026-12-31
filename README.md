# Tactile DOS Bento — Bilingual Astro Portfolio Template

A fast, zero-bloat **bilingual (`EN` / `中文`)**, **Light & Dark** personal website and portfolio template built with **Astro 5**—combining a 12-column interactive Bento homepage with a calm, multi-page editorial archive.

Click **Use this template** on GitHub to create your own site in seconds.

## Features

- **Bilingual by default (`EN` & `中文`):** Built-in Astro i18n routing (`/`, `/zh/`) with localized content collections and language switcher.
- **Tactile DOS Bento Grid:** 12-column responsive Bento layout featuring an auto-generated dot-matrix pixel wordmark (`SITE.wordmark`), live local timezone clock, halftone portrait with shared View Transitions, and dark/light theme persistence.
- **Complete Editorial Sections:** Projects, Writing (Markdown + Shiki dual-theme syntax highlighting), Notes, Uses, Archive, Bookshelf, About, and per-locale RSS feeds (`/rss.xml`, `/zh/rss.xml`).
- **Single Source of Truth:** Personalize the entire site from `src/data/site.ts` and Markdown collections—no complex CMS required.
- **Static & Fast:** Builds 30 static pages in ~1 second; deploys cleanly to Cloudflare Pages, Vercel, Netlify, or GitHub Pages.

## Quick Start

```bash
git clone https://github.com/lincolngao47-arch/tactile-dos-bento.git
cd tactile-dos-bento
npm install
npm run dev
```

Open `http://localhost:4321` to preview locally.

## Customization Guide

1. **Identity, bio, links, principles & stack:** Edit [`src/data/site.ts`](./src/data/site.ts).
   - Changing `SITE.wordmark` automatically regenerates the header dot-matrix pixel wordmark.
   - Changing `SITE.timezone` updates the live local clock on the homepage.
2. **Portrait:** Replace [`src/components/HalftonePortrait.astro`](./src/components/HalftonePortrait.astro) or swap in an `<img>` pointing to `public/avatar.webp` while keeping `class="portrait-vt"` for the shared `/` ↔ `/about` view transition.
3. **Projects & Writing:** Edit or add Markdown files under `src/content/projects/{en,zh}/` and `src/content/writing/{en,zh}/`.
4. **Notes, Uses, Archive & Bookshelf:** Edit `src/data/notes.ts`, `src/data/uses.ts`, `src/data/archive.ts`, and `src/data/bookshelf.ts`.
5. **Domain:** Update `site` in [`astro.config.mjs`](./astro.config.mjs).

## Commands

```bash
npm run dev       # Start local dev server
npm run check     # Run Astro + TypeScript diagnostics
npm run build     # Build static site into ./dist
npm run preview   # Preview production build locally
```

## Deployment

Build command: `npm run build` · Output directory: `dist`

Works out of the box on **Cloudflare Pages**, **Vercel**, **Netlify**, and **GitHub Pages**.

## License

[MIT](./LICENSE)
