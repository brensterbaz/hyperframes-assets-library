# Layout, Audio, and Template Preview Repair Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reorder the HyperFrames community content, make every Remotion sound playable, create distinct visual demonstrations for all 22 Remotion starters, and remove hero-copy overlap at supported viewport sizes.

**Architecture:** Keep the static atlas architecture and generated ingestion catalogs. Move existing HyperFrames DOM sections without changing their IDs, enrich generated Remotion sound records with official URLs, and render starter-specific deterministic HTML/CSS mini-scenes selected by template name. Use browser-native audio controls with an explicit one-at-a-time play action and retain source/documentation links.

**Tech Stack:** Static HTML, CSS, vanilla JavaScript, Node.js catalog generators, official `@remotion/sfx` URLs, Playwright CLI, Vercel.

---

### Task 1: Reorder HyperFrames community content

**Files:**
- Modify: `index.html`
- Modify: `styles.css`

- [ ] Move `#repo-ledger` and `#production-projects` after the Motion Library, Educational Catalog, Prompt Bank, YUV feature, and effect-prompt grid.
- [ ] Add a visual divider and end-of-library introduction so the ledger reads as research/reference material rather than interrupting the visible assets.
- [ ] Confirm all existing IDs remain unchanged so `app.js` rendering and anchor links continue to work.

### Task 2: Restore playable Remotion sounds

**Files:**
- Modify: `scripts/remotion-catalog.mjs`
- Modify: `remotion.js`
- Modify: `remotion.css`
- Modify: `remotion.html`
- Generated: `remotion-data.js`, `remotion-catalog.json`, `remotion-catalog.md`, `atlas.json`, `health.json`, `remotion-health.json`, `llms.txt`

- [ ] Add the official `https://remotion.media/*.wav` URL to every `sound-effects` catalog record, including the `ui-switch` to `switch.wav` filename exception.
- [ ] Render an accessible play/pause button and `<audio preload="none">` for every sound card.
- [ ] Stop any currently playing effect before another begins, reflect loading/error/playing state in the card, and make the waveform animate only during playback.
- [ ] Update the section copy to state that the sounds can be auditioned in the atlas.

### Task 3: Build distinct Remotion starter demonstrations

**Files:**
- Modify: `remotion.js`
- Modify: `remotion.css`
- Modify: `remotion.html`

- [ ] Replace the repeated three-box workflow with starter-specific mini-scenes for blank canvas, Hello World, web render apps, recorder, prompt generation, JavaScript, render server, Electron, React Router, 3D, stills, audiogram, music visualization, narrated story, Skia, transparent overlay, code animation, Stargazer, and TikTok captions.
- [ ] Give each mini-scene a distinct visual hierarchy, motion vocabulary, and output label while keeping the official artwork as supporting provenance.
- [ ] Preserve manual play/pause, hover/focus preview, reduced-motion behavior, scaffold commands, reuse prompts, and source links.

### Task 4: Repair hero overlap responsively

**Files:**
- Modify: `styles.css`
- Modify: `remotion.css`

- [ ] Test both heroes at 1440px, 1024px, 768px, and 390px widths.
- [ ] Constrain display text with fluid sizing and line breaking, reserve vertical space before descriptive copy, and prevent decorative background lettering from entering interactive/copy regions.
- [ ] Verify there is no horizontal overflow or visual collision between the title, description, scope note, and CTA buttons.

### Task 5: Validate, publish, and deploy

**Files:**
- Modify: `README.md`
- Modify: `DEPLOY.md`

- [ ] Run `npm run build`, JavaScript syntax checks, JSON validation, duplicate-ID checks, and assertions that all 32 sound records have working audio URLs.
- [ ] Use Playwright to audition at least three different sound effects, verify only one plays at a time, compare several visibly distinct starter demonstrations, and test all target viewport widths with zero console errors.
- [ ] Run `npx vercel build`, commit the scoped files, push `main`, wait for production, and verify both visual pages plus ingestion endpoints return HTTP 200.
