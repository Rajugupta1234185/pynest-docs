# PyNest Documentation

The documentation site for [PyNest](../pynest/pynest-framework), a modular Python backend framework built on FastAPI.

## Run the site locally

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Open <http://localhost:3000/docs> to browse the docs. The root route at `/` is the site landing page.

## Build and lint

```bash
npm run build
npm run lint
```

The production build compiles the documentation and prepares the Next.js site. It currently loads the Geist font with `next/font/google`, so the build needs access to Google Fonts unless the font is changed to a local copy.

## Edit documentation

Documentation pages are MDX files in `content/docs/`. Add a page with a `.mdx` extension and frontmatter at the top:

```mdx
---
title: Page title
description: A short summary for search and navigation.
---

Write the guide here.
```

Update `content/docs/meta.json` to place the page in the sidebar. Link between guides with their public paths, such as `/docs/quick-start`. The main learning path is:

1. Introduction
2. Installation
3. Quick start
4. Connect features in the app module
5. Build your first feature

Advanced guides cover request lifecycle features, uploads and errors, database integrations, caching, real-time connections, scheduled jobs, and health checks.

## Framework source

Framework implementation and examples live in `../pynest/pynest-framework`. Keep code samples aligned with its public API and optional dependency extras.
