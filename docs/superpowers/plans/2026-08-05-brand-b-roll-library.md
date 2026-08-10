# Brand B-Roll Library Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a fourth, deployable Asset Atlas page containing 50 distinct, brand-safe B-roll motion studies that can be searched, recolored, mixed into sequences, and ingested by Hermes, Obsidian, and Mission Control.

**Architecture:** Store the 50 shot recipes and researched source guidance in a focused catalog module, emit browser, JSON, Markdown, health, and LLM-index representations from the existing build, and render the interactive experience with a dedicated page, stylesheet, and script. Motion previews are deterministic, text-free CSS/DOM studies rather than redistributed stock footage; each recipe carries crop, duration, role, prompt, and licensing metadata.

**Tech Stack:** Static HTML, CSS animations, vanilla JavaScript, Node.js build scripts, Vercel static hosting.

---

### Task 1: Define and validate the 50-shot system

**Files:**
- Create: `scripts/broll-catalog.mjs`
- Create: `scripts/broll-catalog.test.mjs`

- [ ] **Step 1: Write the failing catalog contract test**

Assert exactly 50 records, five families of ten, unique IDs, non-empty generation and HyperFrames prompts, supported crop ratios, and valid 4–7 second durations.

- [ ] **Step 2: Run the contract test and verify it fails**

Run: `node scripts/broll-catalog.test.mjs`
Expected: FAIL because `scripts/broll-catalog.mjs` does not exist.

- [ ] **Step 3: Implement the catalog module**

Export the five-family catalog plus helpers that build the browser payload, ingestion JSON, Markdown document, health data, and `llms.txt` section.

- [ ] **Step 4: Run the contract test and verify it passes**

Run: `node scripts/broll-catalog.test.mjs`
Expected: `B-roll catalog audit passed: 50 shots across 5 families.`

### Task 2: Build the visual B-roll page

**Files:**
- Create: `broll.html`
- Create: `broll.css`
- Create: `broll.js`

- [ ] **Step 1: Create the semantic page shell**

Add an editorial hero, palette lab, filter/search controls, 50-card catalog, sequence mixer, production guidance, source/licensing ledger, and machine-readable links.

- [ ] **Step 2: Implement 50 distinct motion previews**

Render scene-specific DOM from each record's `visual` key and animate through deterministic CSS keyframes. Keep preview controls below the visual, support pointer hover/focus and a persistent play toggle, and respect `prefers-reduced-motion`.

- [ ] **Step 3: Add brand and workflow interactions**

Implement two-color recoloring, light/dark stage selection, search and family filters, prompt copying, recipe copying, selection into a six-shot sequence, duration totals, and combined sequence-prompt copying.

- [ ] **Step 4: Add responsive and accessible styling**

Keep navigation and cards usable on mobile, provide strong focus states, avoid copy/hero collisions, and preserve a central crop-safe overlay for the major social aspect ratios.

### Task 3: Integrate routing and ingestion outputs

**Files:**
- Modify: `scripts/build-site.mjs`
- Modify: `index.html`
- Modify: `remotion.html`
- Modify: `three.html`
- Modify: `vercel.json`
- Modify: `package.json`

- [ ] **Step 1: Add B-roll to the build**

Generate `broll-data.js`, `broll-catalog.json`, `broll-catalog.md`, and `broll-health.json`; include B-roll in `atlas.json`, `llms.txt`, the PWA description, and the `dist` copy list.

- [ ] **Step 2: Add the fourth tab everywhere**

Add `04 B-roll` to all four framework navigation bars and mark it current on `/broll`.

- [ ] **Step 3: Add ingestion routes and headers**

Expose `/api/broll/catalog`, `/api/broll/health`, and `/broll/obsidian`, and include the generated files in cache/CORS and Markdown content-type rules.

- [ ] **Step 4: Add the catalog audit command**

Add `audit:broll` to `package.json` so the data contract can run independently and in deployment checks.

### Task 4: Verify and publish

**Files:**
- Modify only if defects are found during verification.

- [ ] **Step 1: Run automated checks**

Run: `npm run audit:broll && npm run build && npm run check:links && npm run audit:visuals`
Expected: all commands pass; build reports four catalogs and 50 B-roll shots.

- [ ] **Step 2: Inspect the real page in a browser**

Start `npm run preview`, open `/broll`, and verify desktop and narrow-mobile layouts, all filter/copy/mixer controls, distinct motion, reduced-motion behavior, and browser console cleanliness.

- [ ] **Step 3: Commit and push intentionally**

Review `git diff`, commit only the B-roll work with message `feat: add brand b-roll motion library`, and push the current branch.

- [ ] **Step 4: Deploy the production build**

Deploy the verified `dist` output to the existing Vercel project and confirm `/broll`, `/broll-catalog.json`, and `/broll/obsidian` return successfully.
