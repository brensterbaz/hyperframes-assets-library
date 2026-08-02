# Copy, Demo, and Ecosystem Upgrade Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make every useful command and reuse prompt reliably copyable, add motion demos to both starter sections, and expand the ecosystem research with newly verified reusable sources.

**Architecture:** Keep the atlas dependency-free. A shared defensive clipboard helper will use the Clipboard API on secure origins and a temporary textarea fallback elsewhere. HyperFrames starters will use cached official MP4s; Remotion starter cards will use accessible, deterministic mini-demonstrations based on the official template artwork and template purpose. Prompt strings will be generated from stable catalog metadata and included in the machine-readable catalogs.

**Tech Stack:** Static HTML, CSS, vanilla JavaScript, Node.js build scripts, cached MP4/JPEG media, Playwright, Vercel.

---

### Task 1: Repair all copy controls

**Files:**
- Modify: `app.js`
- Modify: `remotion.js`
- Modify: `styles.css`
- Modify: `remotion.css`

- [ ] Replace fire-and-forget clipboard writes with an async helper that tries `navigator.clipboard.writeText()`, falls back to a selected off-screen textarea and `document.execCommand("copy")`, reports failure honestly, and temporarily changes the activated button label to `Copied`.
- [ ] Ensure command buttons stop propagation so card-detail overlays never intercept them.
- [ ] Verify copy behavior on the production-style HTTP server and by reading `navigator.clipboard` output in Playwright.

### Task 2: Upgrade starter cards to watch, copy, and reuse

**Files:**
- Modify: `app.js`
- Modify: `styles.css`
- Modify: `remotion.js`
- Modify: `remotion.css`
- Add: `assets/examples/*.mp4`

- [ ] Cache the eight official HyperFrames starter videos from the official documentation CDN and validate them with `ffprobe`.
- [ ] Add video play/pause controls, source links, init-command copy, and a tailored copyable creation prompt to every HyperFrames starter.
- [ ] Add an interactive representative motion demonstration, source link, scaffold-command copy, and tailored creation prompt to every Remotion starter.
- [ ] Label official versus representative preview media explicitly and support reduced-motion preferences.

### Task 3: Expand and clarify ecosystem coverage

**Files:**
- Add: `research/hyperframes-ecosystem.json`
- Modify: `research/remotion-sources.json`
- Modify: `research/remotion-method.md`
- Modify: `index.html`
- Modify: `remotion.html`
- Modify: `app.js`
- Modify: `remotion.js`

- [ ] Add verified HyperFrames sources for official Vercel and Cloudflare starters, Open Design's 11 prompt templates, the three Archon short templates, the seven-component CYXJ toolkit, and the hand-drawn story template.
- [ ] Add verified Remotion libraries for Remotion UI, Remotion Scenes, Clippkit, Curvable Motion, and Editor Pro Max.
- [ ] Display explicit scope language: official coverage is complete at the pinned commit; community coverage is expanded and curated, not mathematically exhaustive.
- [ ] Give every ecosystem source card a copyable install, clone, or agent prompt when a one-line installer is unavailable.

### Task 4: Add reuse prompts below the ecosystem heading

**Files:**
- Modify: `app.js`
- Modify: `styles.css`
- Modify: `scripts/build-site.mjs`
- Modify: `scripts/remotion-catalog.mjs`

- [ ] Generate a specific reusable agent prompt for every motion-library template, educational template, prompt-bank recipe, YUV effect ID, HyperFrames production project, and Remotion community library.
- [ ] Add prompt buttons without covering motion controls or source links.
- [ ] Include `reusePrompt` in JSON and Markdown ingestion records.
- [ ] Render the 90 YUV effect IDs as searchable/copyable prompt chips instead of only aggregate group counts.

### Task 5: Validate and deploy

**Files:**
- Modify: `README.md`
- Modify: `DEPLOY.md`

- [ ] Run `npm run build`, schema/count assertions, media validation, and `npx vercel build`.
- [ ] Use Playwright to verify copy fallback, video playback, prompt controls, mobile layout, keyboard access, and zero console errors on both tabs.
- [ ] Commit the scoped changes, push `main`, wait for the connected Vercel production build, and verify the visual pages plus ingestion endpoints return HTTP 200.
