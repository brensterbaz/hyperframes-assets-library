# Visual Fidelity Correction Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make every Remotion effect/transition, HyperFrames registry card, and Three.js library/asset card show a visual that truthfully communicates the named behavior or content.

**Architecture:** Keep official source media where it is exact, but stop treating uninformative Remotion documentation screenshots as effect demonstrations. Add semantic renderers and a small integrity audit so every generated card declares whether its visual is an exact source render or a representative behavior model. Expand the Three.js specimen factory only for currently unmapped real-world asset families, then use explicit category/name mappings rather than broad keyword fallbacks.

**Tech Stack:** Vanilla HTML/CSS/JavaScript, Three.js r185, Node.js build scripts, Playwright browser QA, Vercel static deployment.

---

### Task 1: Add a visual-mapping integrity audit

**Files:**
- Create: `scripts/visual-mapping-audit.mjs`
- Modify: `package.json`

- [ ] **Step 1: Write the failing audit**

Create an audit that loads `remotion-data.js`, `data.js`, and `three-data.js`; asserts that all 19 Remotion transitions resolve to a distinct visual key or source clip; rejects generic official-still labeling for Remotion effects; asserts every Three.js `visual` value resolves to a known specimen; and verifies HyperFrames official media URLs are present and unique.

- [ ] **Step 2: Run the audit and verify it fails**

Run: `node scripts/visual-mapping-audit.mjs`

Expected: non-zero exit identifying duplicate transition presentations and unmapped Three.js values such as `furniture`, `animal`, `industrial`, and `rpg`.

- [ ] **Step 3: Add the package command**

Add `"audit:visuals": "node scripts/visual-mapping-audit.mjs"` to `scripts` in `package.json`.

- [ ] **Step 4: Keep the audit failing until Tasks 2–4 are complete**

The audit is the regression gate for the renderer work below.

### Task 2: Replace misleading Remotion effect stills and generic transitions

**Files:**
- Modify: `remotion.js`
- Modify: `remotion.css`
- Modify: `scripts/remotion-catalog.mjs`

- [ ] **Step 1: Route effects through a semantic before/after renderer**

Group official effect names into color, blur, texture, pixel, warp, geometry, light, and compositing behaviors. Render the same recognizable source scene on both sides and apply a name-specific CSS/SVG treatment only to the `EFFECT` side. Label these cards `Representative effect behavior`; keep the source documentation image as an optional reference in details rather than calling it the demonstration.

- [ ] **Step 2: Make all no-clip transitions visually distinct at rest**

Render A and B in a visible midpoint state and add a semantic cue: opacity for Fade, translation arrow for Slide, clipped edge for Wipe, perspective fold for Flip, radial sector for Clock Wipe, hard seam for None, circular mask for Iris, and paired motion arrows for Push Cut.

- [ ] **Step 3: Preserve exact motion clips**

For transitions with a cached official MP4, continue to use the clip and label it `Official motion clip`; do not replace exact source media with a diagram.

- [ ] **Step 4: Rebuild generated Remotion artifacts**

Run: `node scripts/remotion-catalog.mjs`

Expected: generated catalog files retain all official entries and source URLs.

### Task 3: Make HyperFrames effects legible before interaction

**Files:**
- Modify: `app.js`
- Modify: `styles.css`

- [ ] **Step 1: Add truthful media-status labels**

Label the poster `Official poster` and the video `Official motion render`; never describe a poster as the effect itself.

- [ ] **Step 2: Preload enough motion metadata for a representative first frame**

For official cards with video, seek the hidden video to a deterministic representative fraction after metadata loads, then reveal that paused frame as the card preview. Hover/tap still starts the full loop from frame zero, and reduced-motion users retain the official poster.

- [ ] **Step 3: Verify static exceptions remain explicit**

Keep Texture Mask Text labeled as an intentionally static styling component and do not synthesize animation for it.

### Task 4: Add truthful Three.js asset specimens and explicit mappings

**Files:**
- Modify: `scripts/three-catalog.mjs`
- Modify: `three-atlas.js`
- Modify: `three.css`

- [ ] **Step 1: Add missing procedural specimen families**

Add deterministic interactive scenes for restaurant/food, furniture, factory, city, cave, pet/animal, spacecraft, sci-fi props, sci-fi station, spatial UI, physics stack, and asset pipeline. Each new key must be selectable in the shared 3D studio and included in generated thumbnails.

- [ ] **Step 2: Replace heuristic false matches**

Use exact library category mappings plus narrowly scoped name overrides. In particular, map UI libraries to spatial UI, physics libraries to a collision stack, renderers to a light/material test, pipelines/loaders to an asset pipeline, and framework bindings to a component scene rather than a torus knot.

- [ ] **Step 3: Correct asset-source mappings**

Map restaurant, city, factory, cave, pets/animals, spacecraft, sci-fi props, and modular sci-fi buildings to their new specimen families. Keep each card labeled `Representative category model` so it cannot be confused with an included source model.

- [ ] **Step 4: Regenerate Three.js data**

Run: `node scripts/three-catalog.mjs`

Expected: the specimen count increases and all asset/library visual keys resolve.

### Task 5: Verify, build, and deploy

**Files:**
- Verify: all files above plus `dist/`

- [ ] **Step 1: Run regression gates**

Run: `npm run audit:visuals && npm run build`

Expected: both commands exit zero.

- [ ] **Step 2: Test the built site in a real browser**

Serve `dist` on port 4177 and use Playwright to inspect Remotion Blur/Burlap/Fade/Slide, HyperFrames representative motion frames, and Three.js Restaurant/Cube Pets/Sci-Fi Essentials/Factory cards. Check console errors, keyboard access, motion controls, and 1440px plus mobile layouts.

- [ ] **Step 3: Commit and push**

Commit only the visual-fidelity files with a message such as `fix: make catalog previews match their assets`, then push the current branch.

- [ ] **Step 4: Verify Vercel production**

Wait for the GitHub-linked Vercel deployment, reopen the production URLs, and repeat the named-card smoke checks.
