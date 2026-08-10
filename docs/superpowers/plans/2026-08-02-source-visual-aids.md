# Source Visual Aids Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make every HyperFrames ecosystem source, Remotion community library, and Three.js code or asset source visually understandable before the user follows its external link.

**Architecture:** Keep the researched JSON ledgers as factual source records and derive deterministic representative visuals in the three page renderers. HyperFrames and Remotion use semantic HTML/CSS motion diagrams; Three.js reuses its existing procedural specimen renderer to create visual thumbnails and routes each library or asset source into the interactive workbench. Every generated aid is labelled representative so source-owned media is never implied.

**Tech Stack:** Vanilla HTML/CSS/JavaScript, deterministic CSS keyframes, Three.js r185, the existing static catalog build, Playwright browser QA, Vercel.

---

### Task 1: HyperFrames ecosystem visual wall

**Files:**
- Modify: `app.js`
- Modify: `styles.css`
- Modify: `index.html`

- [ ] **Step 1: Add a semantic visual resolver**

Map each of the 20 repository names to a visual family such as `launch`, `education`, `effects`, `deployment`, `story`, `studio`, or `pipeline`. Return deterministic markup with a visual label, timeline, frame stack, and representative scene objects.

- [ ] **Step 2: Mount the visual above each ledger card**

Render the visual aid before the repository copy while retaining setup, prompt, source, licence, popularity, and freshness controls.

- [ ] **Step 3: Style and animate the visual system**

Use shared geometry plus family-specific composition, color, and keyframes. Disable motion under `prefers-reduced-motion` and keep labels visible at 390px.

- [ ] **Step 4: Update the section explanation**

State that every repository now includes a labelled representative workflow diagram and that linked source media remains authoritative.

### Task 2: Remotion community visual demonstrations

**Files:**
- Modify: `remotion.js`
- Modify: `remotion.css`
- Modify: `remotion.html`

- [ ] **Step 1: Preserve source-owned previews**

Continue rendering repository images when `previewUrl` exists and label them `Source gallery preview`.

- [ ] **Step 2: Replace alternating fallback orbs**

Derive a distinct visual family from repository name, examples, and description: component registry, editor, captions, charts, collage, launch film, shader, podcast, template wall, or generated timeline.

- [ ] **Step 3: Add miniature frame-driven demonstrations**

Render a timeline ruler and three reusable scene elements per family. CSS animations are page demonstrations only; the copy must clarify that production Remotion code should use frame-derived animation.

- [ ] **Step 4: Verify every community card has a visible aid**

Assert all 21 repository cards contain either an image or `rm-repo-demo`, plus the representative/source-owned media label.

### Task 3: Three.js visual source browser

**Files:**
- Modify: `three-atlas.js`
- Modify: `three.css`
- Modify: `three.html`

- [ ] **Step 1: Resolve every code library to a procedural specimen**

Use category and keyword matching to choose an existing specimen key for frameworks, physics, shaders, particles, data visualization, XR, avatars, loaders, game engines, and controls.

- [ ] **Step 2: Add rendered thumbnails to all code cards**

Insert a `data-library-thumbnail` image with a representative label. Populate it from the existing deterministic WebGL thumbnail cache after generation.

- [ ] **Step 3: Add interactive workbench routing**

Add `Open live 3D` buttons that select the associated specimen and scroll the user to the existing orbit/zoom workbench.

- [ ] **Step 4: Expand each asset card into a visual triptych**

Resolve each asset family to one main and two supporting specimen keys, render all three thumbnails, and keep the existing licence and source labels adjacent.

- [ ] **Step 5: Add visual coverage counts**

Update section copy and browser counts so the page states that all 52 code libraries and all 41 asset sources have representative visual aids.

### Task 4: Build, test, and publish

**Files:**
- Modify generated catalog and deployment files through `npm run build`

- [ ] **Step 1: Run syntax and catalog checks**

Run `npm run build`, `node --check` for all changed scripts, `git diff --check`, and verify source/card counts remain 20, 21, 52, and 41.

- [ ] **Step 2: Run desktop visual QA**

Use Playwright at 1280×900 to inspect one representative card per visual family, check the Three.js workbench routing, and assert zero console errors.

- [ ] **Step 3: Run mobile visual QA**

Use Playwright at 390×844 to inspect one new visual card on each framework page and verify labels, controls, and imagery do not overlap.

- [ ] **Step 4: Publish and verify production**

Commit the scoped changes, push the current PR branch, deploy with `npx vercel --prod --yes`, and verify the three page routes plus JSON/Markdown ingestion endpoints return HTTP 200.
