# Remotion Atlas Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a researched, visual Remotion component catalog as the second framework tab in the existing Vercel Asset Atlas.

**Architecture:** Keep the existing HyperFrames page stable and add `/remotion` as a sibling static page with its own data, renderer, styles, and ingestion documents. Generate both frameworks from the existing zero-dependency Node build, using locally cached official preview media and deterministic CSS/SVG motion diagrams where official video is unavailable.

**Tech Stack:** Static HTML, CSS, browser JavaScript, Node.js build scripts, Vercel static output, GitHub/Vercel continuous deployment.

---

### Task 1: Freeze the research snapshot

**Files:**
- Create: `research/remotion-sources.json`
- Create: `research/remotion-method.md`

- [ ] **Step 1: Record the official source pin**

Store `remotion-dev/remotion`, version `4.0.504`, commit `1201aa5524b30a42d82aebcbf92a682b0522144a`, and the 2 August 2026 snapshot date in `research/remotion-sources.json`.

- [ ] **Step 2: Record official collections**

List the public exports from `remotion`, `@remotion/media`, `@remotion/effects`, `@remotion/transitions`, `@remotion/shapes`, `@remotion/rough-notation`, `@remotion/animated-emoji`, `@remotion/lottie`, `@remotion/rive`, `@remotion/three`, `@remotion/motion-blur`, `@remotion/light-leaks`, `@remotion/rounded-text-box`, and `@remotion/sfx`.

- [ ] **Step 3: Record templates and community sources**

Include the free templates listed at `https://www.remotion.dev/templates` plus the researched repositories `Remocn/remocn`, `reactvideoeditor/remotion-templates`, `av/remotion-bits`, `stefanwittwer/remotion-animated`, `Vincentwei1021/video-shotcraft`, and `ali-abassi/remotion-templates`, preserving each repository's license signal.

- [ ] **Step 4: Validate the research JSON**

Run:

```bash
node -e "const d=require('./research/remotion-sources.json'); if(!d.officialCommit||!d.collections.length||!d.repositories.length) process.exit(1); console.log(d.collections.length, d.repositories.length)"
```

Expected: two positive integers and exit code `0`.

### Task 2: Cache visual evidence and create the browser dataset

**Files:**
- Create: `assets/remotion/effects/*`
- Create: `assets/remotion/transitions/*`
- Create: `assets/remotion/templates/*`
- Create: `remotion-data.js`

- [ ] **Step 1: Cache official effect previews**

Download the `effects-*-preview.png` files from `packages/docs/static/img` at the pinned commit into `assets/remotion/effects/`.

- [ ] **Step 2: Cache official transition previews**

Download available `*-transition-thumb.mp4` files from `packages/docs/static/img` at the pinned commit into `assets/remotion/transitions/`; mark remaining transitions for deterministic CSS/SVG diagrams.

- [ ] **Step 3: Cache official template artwork**

Download the matching `packages/docs/static/generated/template-*.png` files at the pinned commit into `assets/remotion/templates/`.

- [ ] **Step 4: Build the browser catalog**

Expose one deterministic object:

```js
window.REMOTION_CATALOG = {
  generatedAt: "2026-08-02",
  officialCommit: "1201aa5524b30a42d82aebcbf92a682b0522144a",
  version: "4.0.504",
  core: [], effects: [], transitions: [], shapes: [], annotations: [],
  integrations: [], templates: [], soundEffects: [], repositories: []
};
```

Every item must include a stable `id`, title, collection, description, package/import hint, source URL, license signal, and either cached media or a deterministic visual preset.

### Task 3: Build the Remotion tab page

**Files:**
- Create: `remotion.html`
- Create: `remotion.js`
- Create: `remotion.css`
- Modify: `index.html`
- Modify: `styles.css`

- [ ] **Step 1: Add framework tabs to both pages**

Add a persistent two-option navigation where HyperFrames links to `/` and Remotion links to `/remotion`, with `aria-current="page"` on the active page.

- [ ] **Step 2: Build the Remotion page structure**

Create sections for orientation, official components, effects, transitions, shapes and annotations, templates, sound effects, community repositories, license guidance, and machine ingestion.

- [ ] **Step 3: Implement search and filters**

Use one client-side state object:

```js
const state = {query: "", collection: "all"};
```

Filter by normalized title, package, description, tags, and collection; update the visible result count and empty state after every change.

- [ ] **Step 4: Implement motion previews**

Autoplay cached transition clips on hover/focus and animate deterministic CSS/SVG presets for shapes, annotations, core components, and integration cards. Respect `prefers-reduced-motion` and expose play/pause controls for touch and keyboard users.

- [ ] **Step 5: Add detail dialogs and copy actions**

Each card opens a dialog with source, documentation, license signal, import hint, and install command. Copy actions must use `navigator.clipboard` with a visible status announcement.

### Task 4: Add Remotion ingestion endpoints

**Files:**
- Modify: `scripts/build-site.mjs`
- Modify: `vercel.json`
- Modify: `README.md`
- Modify: `DEPLOY.md`
- Generate: `remotion-catalog.json`
- Generate: `remotion-catalog.md`
- Generate: `remotion-health.json`
- Generate: `llms.txt`

- [ ] **Step 1: Load and normalize Remotion records**

Load `remotion-data.js` in the existing VM-based build and convert every browser record into a standalone ingestion record with framework `remotion`.

- [ ] **Step 2: Generate machine documents**

Write JSON, Obsidian Markdown with YAML frontmatter, and health data. Extend `llms.txt` so agents can discover both HyperFrames and Remotion without changing the existing HyperFrames endpoint contract.

- [ ] **Step 3: Add Vercel aliases**

Add rewrites for `/api/remotion/catalog`, `/api/remotion/health`, and `/remotion/obsidian`, with CORS and correct Markdown content headers.

- [ ] **Step 4: Document the live routes**

Update the README and deployment guide with `/remotion`, `/remotion-catalog.json`, and each API alias.

### Task 5: Validate, publish, and verify production

**Files:**
- Test: `dist/remotion.html`
- Test: generated Remotion ingestion files

- [ ] **Step 1: Run the deterministic build**

Run:

```bash
npm run build
```

Expected: exit code `0`, no missing local media, unique stable IDs, and generated files under `dist/`.

- [ ] **Step 2: Run browser QA**

Verify desktop and mobile layouts, both framework tabs, search, filters, motion, dialogs, keyboard access, and a clean browser console.

- [ ] **Step 3: Commit and push**

Run:

```bash
git add index.html styles.css remotion.html remotion.css remotion.js remotion-data.js scripts/build-site.mjs vercel.json README.md DEPLOY.md research assets/remotion docs/superpowers/plans/2026-08-02-remotion-atlas.md
git commit -m "Add researched Remotion component atlas"
git push
```

- [ ] **Step 4: Verify Vercel production**

Confirm `200` responses and expected content types for `/remotion`, `/api/remotion/catalog`, `/api/remotion/health`, `/remotion/obsidian`, and `/llms.txt` after the GitHub-triggered production deployment reaches `Ready`.
