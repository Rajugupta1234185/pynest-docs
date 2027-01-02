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

The production build compiles the MDX guides and prepares the Next.js site. The current site uses system fonts and does not fetch Google Fonts.

## Documentation structure and checks

Pages live in feature directories under content/docs. Each section has a meta.json file that drives the Fumadocs sidebar. The home page is content/docs/index.mdx.

Regenerate the public API export index from the sibling PyNest source checkout with npm run docs:api. This script reads the public export list in the framework source and uses Python's standard library.

Check documentation routes and sidebar references with npm run docs:check-links.

## Edit documentation

Documentation pages are MDX files in `content/docs/`. Add a page with a `.mdx` extension and frontmatter at the top:

```mdx
---
title: Page title
description: A short summary for search and navigation.
---

Write the guide here.
```

Update the relevant category `meta.json` to place the page in the sidebar. Link between guides with their public paths, such as `/docs/getting-started/quick-start`. The main learning path is:

1. Why PyNest?
2. Installation
3. Quick start
4. Project structure and module composition
5. Build your first feature

Other sections cover HTTP features, database integrations, WebSockets, events and scheduling, caching, deployment, Django, the CLI, and the generated public API index.

## Framework source

Framework implementation and examples live in `../pynest/pynest-framework`. Keep code samples aligned with its public API and optional dependency extras.
