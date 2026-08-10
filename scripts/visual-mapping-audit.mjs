import fs from "node:fs";
import vm from "node:vm";

const failures = [];
const expect = (condition, message) => { if (!condition) failures.push(message); };

function loadBrowserData(file, globalName) {
  const context = {window:{}};
  vm.runInNewContext(fs.readFileSync(file, "utf8"), context, {filename:file});
  return context.window[globalName];
}

const remotion = loadBrowserData("remotion-data.js", "REMOTION_CATALOG");
const remotionRenderer = fs.readFileSync("remotion.js", "utf8");
const remotionCss = fs.readFileSync("remotion.css", "utf8");
const transitions = remotion.items.filter((item) => item.collection === "transitions");
expect(transitions.length === 19, `Expected 19 Remotion transitions, found ${transitions.length}`);
// Every canvas effect must ship a real rendered before/after example (clip + poster).
const effectItems = remotion.items.filter((item) => item.collection === "effects");
for (const item of effectItems) {
  expect(Boolean(item.motionUrl), `Effect ${item.title} has no rendered example clip`);
  expect(Boolean(item.previewUrl), `Effect ${item.title} has no rendered poster`);
}
for (const item of transitions.filter((entry) => !entry.motionUrl)) {
  expect(remotionCss.includes(`.rm-${item.visual}`), `${item.title} has no distinct transition presentation`);
}

const hyperframes = loadBrowserData("data.js", "HF_CATALOG");
const media = new Set();
for (const item of hyperframes.official) {
  expect(Boolean(item.preview), `HyperFrames ${item.title} has no official poster`);
  expect(!media.has(item.preview), `HyperFrames poster is reused by another registry item: ${item.preview}`);
  media.add(item.preview);
  if (item.video) {
    expect(!media.has(item.video), `HyperFrames motion render is reused by another registry item: ${item.video}`);
    media.add(item.video);
  }
}

const three = loadBrowserData("three-data.js", "THREE_ATLAS");
const threeRenderer = fs.readFileSync("three-atlas.js", "utf8");
const specimenKeys = new Set(three.specimens.map((item) => item.key));
const expectedAssetVisuals = {
  "KayKit Restaurant Bits":"restaurant",
  "KayKit City Builder Bits":"city",
  "Kenney City Kit · Industrial":"factory",
  "Kenney Factory Kit":"factory",
  "Kenney Modular Cave Kit":"cave",
  "Kenney Cube Pets":"pet",
  "Quaternius Animated Animals":"animal",
  "Quaternius Spaceships":"spacecraft",
  "NASA 3D Resources":"spacecraft",
  "Quaternius Sci-Fi Essentials Kit":"sci-fi-props",
  "Kenney Modular Space Kit":"space-station",
  "Quaternius Modular Sci-Fi MegaKit":"space-station",
  "3dicons":"icon-grid"
};
for (const [name, visual] of Object.entries(expectedAssetVisuals)) {
  const item = three.assetLibraries.find((entry) => entry.name === name);
  expect(Boolean(item), `Missing Three.js asset source: ${name}`);
  expect(item?.visual === visual, `${name} resolves to ${item?.visual || "nothing"}, expected ${visual}`);
  expect(specimenKeys.has(visual), `${name} points at missing live specimen ${visual}`);
}
for (const key of ["spatial-ui", "physics-stack", "asset-pipeline", "component-scene", "render-test"]) {
  expect(specimenKeys.has(key), `Missing code-library specimen ${key}`);
  expect(threeRenderer.includes(`"${key}"`), `Three.js object factory does not render ${key}`);
}

// ── Community-collection previews (HyperFrames ecosystem + Remotion libraries) ──
// Guarantees for the three previously placeholder-backed collections:
//  1. any referenced preview/video file actually exists on disk (no broken wiring)
//  2. previews are not reused between cards
//  3. reports capture coverage (real media vs representative fallback) without
//     failing on not-yet-captured cards — the capture backlog lives in capture-manifest.json.
import path from "node:path";
const seenMedia = new Set();
const coverage = {};
function auditPreview(collection, label, preview, video) {
  coverage[collection] = coverage[collection] || { total: 0, real: 0 };
  coverage[collection].total += 1;
  for (const file of [preview, video].filter(Boolean)) {
    if (/^https?:/.test(file)) continue;
    expect(fs.existsSync(path.resolve(file)), `${collection} · ${label} references missing media file: ${file}`);
    expect(!seenMedia.has(file), `${collection} media reused by another card: ${file}`);
    seenMedia.add(file);
  }
  if (preview) coverage[collection].real += 1;
}
for (const repo of loadBrowserData("ecosystem-data.js", "VIDEO_ECOSYSTEM").hyperframes) {
  auditPreview("hf-ecosystem", repo.name, repo.preview, repo.video);
}
for (const repo of remotion.repositories) {
  auditPreview("remotion-library", repo.title, repo.previewUrl, repo.motionUrl);
}
// Effect-name accuracy (offline guard; full URL validation is `npm run check:links`).
const effectNames = new Set(remotion.items.filter((i) => i.collection === "effects").map((i) => i.name));
expect(!effectNames.has("translate"), "Non-existent 'translate' effect is back — Remotion ships uv-translate and xy-translate, not translate");
for (const name of ["uv-translate", "xy-translate"]) {
  expect(effectNames.has(name), `Missing real Remotion effect: ${name}`);
}

const coverageLine = Object.entries(coverage).map(([k, v]) => `${k} ${v.real}/${v.total}`).join(" · ");
console.log(`Community preview coverage: ${coverageLine}`);

if (failures.length) {
  console.error(`Visual mapping audit failed (${failures.length})`);
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exit(1);
}

console.log(`Visual mapping audit passed: ${transitions.length} Remotion transitions, ${hyperframes.official.length} HyperFrames registry items, ${three.assetLibraries.length} Three.js asset sources.`);
