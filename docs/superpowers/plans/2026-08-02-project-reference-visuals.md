# Project Reference Visuals Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Give all 28 finished HyperFrames project references an immediately understandable animated visual thumbnail.

**Architecture:** Keep the existing project-name arrays and source links unchanged. Derive a deterministic visual family from each project slug, render a labelled semantic HTML scene inside every project card, and use shared CSS geometry with family-specific composition for product UI, documents, cloud rendering, storyboards, timelines, music, space, VFX, learning, and short-form video.

**Tech Stack:** Vanilla JavaScript, semantic HTML, CSS keyframes, existing static build, Playwright, Vercel.

---

### Task 1: Render 28 visual project cards

**Files:**
- Modify: `app.js`
- Modify: `styles.css`
- Modify: `index.html`

- [ ] **Step 1: Add project visual-family resolution**

Resolve each slug into one of these visual families using stable keywords: `product`, `document`, `cloud`, `storyboard`, `timeline`, `audio`, `space`, `vfx`, `website`, `learning`, `short`, or `motion`.

- [ ] **Step 2: Add deterministic scene markup**

Render a project thumbnail with a visible `Representative project scene` label, family label, frame counter, project initials, and family-specific visual objects before the title and controls.

- [ ] **Step 3: Convert the compact rows into visual cards**

Use a responsive two-column grid inside each collection at desktop width and one column on narrow screens. Retain every copy prompt and source link.

- [ ] **Step 4: Add motion and reduced-motion support**

Animate only deterministic transforms, masks, bars, playheads, orbit paths, and waveform geometry. Disable every new animation under `prefers-reduced-motion`.

- [ ] **Step 5: Update the section explanation**

Explain that all 28 projects have representative scene aids and that the linked repositories remain authoritative.

### Task 2: Verify and publish

**Files:**
- Modify generated deployment output through `npm run build`

- [ ] **Step 1: Validate coverage and syntax**

Run `npm run build`, `node --check app.js`, and `git diff --check`; assert that the DOM contains 16 launch visuals and 12 learning visuals.

- [ ] **Step 2: Run browser QA**

Inspect launch and student cards at 1280×900 and 390×844, verify copy/source controls remain usable, and assert zero console errors.

- [ ] **Step 3: Publish**

Commit, push the current PR branch, deploy production with Vercel, and verify `/`, `/catalog.json`, `/catalog.md`, and `/llms.txt` return HTTP 200.
