import { bundle } from "@remotion/bundler";
import { renderMedia, renderStill, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync("../remotion-data.js", "utf8"), ctx);
let effects = ctx.window.REMOTION_CATALOG.items.filter((i) => i.collection === "effects").map((e) => e.name);
const only = process.argv.slice(2);
if (only.length) effects = effects.filter((n) => only.includes(n));

const MP4_DIR = path.resolve("../assets/remotion/effects-motion");
const JPG_DIR = path.resolve("../assets/remotion/effects");
fs.mkdirSync(MP4_DIR, { recursive: true });

console.log(`Bundling once for ${effects.length} effect(s)…`);
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const chromiumOptions = { gl: "angle" };
let i = 0;
for (const name of effects) {
  i++;
  const composition = await selectComposition({ serveUrl, id: `effect-${name}`, chromiumOptions });
  await renderMedia({ serveUrl, composition, codec: "h264", outputLocation: path.join(MP4_DIR, `${name}.mp4`), chromiumOptions, crf: 23 });
  await renderStill({ serveUrl, composition, frame: Math.round(composition.durationInFrames * 0.62), output: path.join(JPG_DIR, `${name}.jpg`), chromiumOptions, imageFormat: "jpeg", jpegQuality: 82 });
  console.log(`[${i}/${effects.length}] ${name} ✓`);
}
console.log("All done.");
