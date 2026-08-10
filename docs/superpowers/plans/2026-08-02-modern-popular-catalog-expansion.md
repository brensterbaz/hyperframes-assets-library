# Modern Popular Catalog Expansion Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Expand the HyperFrames, Remotion, and Three.js catalogs with modern, well-liked sources that are currently absent, while exposing adoption, freshness, and licence signals in the visual atlas and ingestion outputs.

**Architecture:** Keep the three existing research ledgers as the source of truth. Add curated records with dated popularity evidence, let the existing build normalize them into browser and ingestion catalogs, and render compact popularity/freshness signals in each framework's source cards. Do not mirror third-party code or model files; link to the canonical source and keep licence caveats attached to each record.

**Tech Stack:** Static HTML/CSS/JavaScript, Node.js catalog build scripts, GitHub repository metadata, official project documentation, Vercel.

---

### Task 1: Expand the HyperFrames ecosystem ledger

**Files:**
- Modify: `research/hyperframes-ecosystem.json`
- Modify: `app.js`
- Modify: `styles.css`

- [ ] **Step 1: Add researched source records**

Add OpenMontage, video-use, html-video, Brag, Motion Anything, Motion Skills, HyperFrames Motion Director, and Orkas VideoStudio. Each record must include `stars`, `lastPush`, `popularitySignal`, licence, count, setup command, and a reusable prompt.

- [ ] **Step 2: Render adoption and freshness**

Extend `renderCommunity()` so each repository card displays a compact signal such as `44.7K stars · active Jul 2026` while preserving setup, prompt, source, and licence controls.

- [ ] **Step 3: Verify generated ingestion records**

Run:

```bash
npm run build
node -e 'const c=require("./catalog.json"); console.log(c.stats.ecosystemSources)'
```

Expected: the ecosystem source count increases by eight and every new source appears in `catalog.json` and `catalog.md`.

### Task 2: Expand the Remotion community ledger

**Files:**
- Modify: `research/remotion-sources.json`
- Modify: `scripts/remotion-catalog.mjs`
- Modify: `remotion.js`
- Modify: `remotion.css`

- [ ] **Step 1: Add modern repositories**

Add Claude Code Video Toolkit, short-video-maker, Brainrot.js, Motion Skills, Marketing Studio, Paper Collage Video, 30x Video, Locomotion, JSON Render Remotion, and Video Podcast Maker. Record stars, last push, unique visual contribution, count/count label, licence, setup command, and example assets.

- [ ] **Step 2: Preserve research metadata**

Update `normalizeRepository()` to pass `stars`, `lastPush`, and `popularitySignal` into browser and ingestion records.

- [ ] **Step 3: Show why each source is popular or current**

Add a visible metadata row to `.rm-repository-card` with formatted GitHub stars and last-push month. Preserve the existing diagram fallback for repositories without a cached image.

- [ ] **Step 4: Verify counts and prompts**

Run:

```bash
npm run build
node -e 'const c=require("./remotion-catalog.json"); console.log(c.stats.communityLibraries)'
```

Expected: ten additional community libraries, each with a setup command and reuse prompt.

### Task 3: Expand Three.js code and game-asset sources

**Files:**
- Modify: `research/three-sources.json`
- Modify: `three-atlas.js`
- Modify: `three.css`

- [ ] **Step 1: Add modern code libraries**

Add img2threejs, GaussianSplats3D, TalkingHead, Threepipe, ecctrl, Koota, phy, Voxelize, MindAR, and pmndrs Racing Game with stars, last-push date, licence, install/setup command, and category.

- [ ] **Step 2: Add missing asset sources and packs**

Add pmndrs Market, Open Source 3D Assets, 3dicons, Numinia, KayKit Restaurant Bits, KayKit City Builder Bits, Kenney Modular Cave, Kenney Modular Space, Kenney Factory, Kenney Car, Kenney Modular Dungeon, Kenney Cube Pets, Quaternius Sci-Fi Essentials, and Quaternius Modular Sci-Fi MegaKit. Preserve pack counts, CC0/free-tier wording, visual category, and current popularity signal.

- [ ] **Step 3: Render popularity evidence**

Show stars/freshness in code-library cards and rating/community signals in asset cards. Include these fields in text search so queries such as `popular`, `2026`, `game`, and `CC0` find the new records.

- [ ] **Step 4: Verify the catalog**

Run:

```bash
npm run build
node -e 'const c=require("./three-catalog.json"); console.log(c.stats)'
```

Expected: ten additional code libraries and fourteen additional asset sources with stable IDs, copy prompts, links, and licence signals.

### Task 4: Update documentation and browser QA

**Files:**
- Modify: `README.md`
- Generated: `catalog.json`, `catalog.md`, `ecosystem-data.js`, `remotion-data.js`, `remotion-catalog.json`, `remotion-catalog.md`, `remotion-health.json`, `three-data.js`, `three-catalog.json`, `three-catalog.md`, `three-health.json`, `atlas.json`, `llms.txt`

- [ ] **Step 1: Update scope counts and research language**

Document the new source totals and explain that stars and last-push dates are dated discovery signals, not quality guarantees.

- [ ] **Step 2: Run static checks**

```bash
npm run build
node --check app.js
node --check remotion.js
node --check three-atlas.js
node --check scripts/remotion-catalog.mjs
node --check scripts/three-catalog.mjs
git diff --check
```

Expected: all commands exit zero.

- [ ] **Step 3: Test all three pages at desktop and mobile widths**

Open `/`, `/remotion`, and `/three` in Chromium. Confirm new cards render, metadata does not overlap controls, filters and copy buttons remain usable, and the console has no errors at 1280×800 and 390×844.

- [ ] **Step 4: Publish and verify**

Commit the research expansion, push the current branch, deploy with `npx vercel --prod --yes`, then verify the three pages and six JSON/Markdown catalog routes return HTTP 200.
