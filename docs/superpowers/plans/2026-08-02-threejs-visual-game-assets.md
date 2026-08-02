# Three.js Visual Game Assets Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the Three.js catalog visibly preview every specimen, add practical game-world objects and free asset packs, and move HyperFrames/Remotion playback controls out of animation media.

**Architecture:** Extend the existing procedural specimen registry with game-world groups built from Three.js primitives. Generate static preview images at runtime with one temporary shared WebGL renderer, then load the selected specimen into the existing interactive studio. Keep sourced asset packs in the research JSON and emit them through the established browser, JSON and Markdown build pipeline.

**Tech Stack:** Static HTML/CSS, browser JavaScript, Three.js 0.185.1, OrbitControls, Node.js catalog generation, Playwright CLI, Vercel.

---

### Task 1: Expand the researched game-asset ledger

**Files:**
- Modify: `research/three-sources.json`
- Modify: `scripts/three-catalog.mjs`

- [ ] Add pack-level records for CC0 nature, buildings, dungeons, characters, vehicles, props and animation sources from Kenney, Quaternius and KayKit.
- [ ] Preserve whether a pack is fully free, has a free tier or varies per downloaded asset.
- [ ] Add a `visual` key so the browser can render a category-specific diorama for every source.
- [ ] Run `npm run build` and expect the Three.js asset-library count to increase in `three-health.json`.

### Task 2: Add game-world Three.js specimens and real thumbnails

**Files:**
- Modify: `scripts/three-catalog.mjs`
- Modify: `three-atlas.js`
- Modify: `three.css`
- Modify: `three.html`

- [ ] Add procedural cottage, pine, forest, village, castle, tower, bridge, terrain, rocks, crate, barrel, sword-and-shield, chest, coin, vehicle and robot specimens.
- [ ] Implement each specimen through the existing `objectFactory()` contract so it supports disposal, wireframe, animation and the shared studio lighting.
- [ ] Add one temporary thumbnail renderer using the same hemisphere, directional and rim-light hierarchy; render each specimen once and dispose the thumbnail renderer.
- [ ] Replace text-only specimen buttons with visual cards that show the actual rendered object and a clear “load live 3D” action.
- [ ] Add game-category filtering so houses, nature, props, vehicles and characters are easy to find.

### Task 3: Make free game-asset sources visual

**Files:**
- Modify: `three-atlas.js`
- Modify: `three.css`
- Modify: `three.html`

- [ ] Give every asset source a representative procedural diorama keyed to its contents.
- [ ] Add asset-type filters and explicit counts for Buildings, Nature, Characters, Props, Vehicles, Dungeons and General libraries.
- [ ] Keep source, licence and copy-prompt actions below the visual instead of overlaying it.

### Task 4: Relocate HyperFrames and Remotion playback controls

**Files:**
- Modify: `app.js`
- Modify: `styles.css`
- Modify: `remotion.js`
- Modify: `remotion.css`

- [ ] Move the HyperFrames motion label/play button from `.asset-visual` into `.asset-copy`.
- [ ] Move the Remotion motion button from `.rm-card-visual` into `.rm-card-copy`.
- [ ] Preserve existing hover, keyboard, touch and pinned-play behavior through the same data attributes.
- [ ] Ensure the full-card detail button remains below media controls in stacking order.

### Task 5: Validate and publish

**Files:**
- Generated: `three-data.js`, `three-catalog.json`, `three-catalog.md`, `three-health.json`, `atlas.json`, `llms.txt`

- [ ] Run `npm run build`, JavaScript syntax checks and `git diff --check`.
- [ ] Use Playwright on desktop and 390px mobile to inspect thumbnails, specimen switching, filters and relocated controls.
- [ ] Commit to `agent/threejs-interactive-atlas`, push the existing draft PR and deploy the exact commit to Vercel production.
