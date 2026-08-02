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
expect(remotionRenderer.includes("function effectDiagram"), "Remotion effects still use source screenshots instead of a semantic effect renderer");
expect(remotionRenderer.includes("Representative effect behavior"), "Remotion effect previews are not labelled as representative behavior");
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

if (failures.length) {
  console.error(`Visual mapping audit failed (${failures.length})`);
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exit(1);
}

console.log(`Visual mapping audit passed: ${transitions.length} Remotion transitions, ${hyperframes.official.length} HyperFrames registry items, ${three.assetLibraries.length} Three.js asset sources.`);
