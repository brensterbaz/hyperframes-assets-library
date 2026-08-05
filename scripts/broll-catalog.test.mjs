import assert from "node:assert/strict";
import { BROLL_FAMILIES, BROLL_SHOTS } from "./broll-catalog.mjs";

assert.equal(BROLL_FAMILIES.length, 5, "expected five B-roll families");
assert.equal(BROLL_SHOTS.length, 50, "expected exactly 50 B-roll shots");
assert.equal(new Set(BROLL_SHOTS.map((shot) => shot.id)).size, 50, "shot IDs must be unique");

for (const family of BROLL_FAMILIES) {
  assert.equal(BROLL_SHOTS.filter((shot) => shot.family === family.id).length, 10, `${family.id} must contain ten shots`);
}

for (const shot of BROLL_SHOTS) {
  assert.ok(BROLL_FAMILIES.some((family) => family.id === shot.family), `${shot.id} has an unknown family`);
  assert.ok(shot.title.length > 2, `${shot.id} needs a title`);
  assert.ok(shot.description.length > 24, `${shot.id} needs a useful description`);
  assert.ok(shot.generationPrompt.length > 120, `${shot.id} needs a production-ready generation prompt`);
  assert.ok(shot.hyperframesPrompt.includes("HyperFrames"), `${shot.id} needs a HyperFrames prompt`);
  assert.ok(shot.durationSeconds >= 4 && shot.durationSeconds <= 7, `${shot.id} duration must be 4–7 seconds`);
  assert.deepEqual(shot.ratios, ["16:9", "4:5", "1:1", "9:16"], `${shot.id} must support all target ratios`);
  assert.match(shot.visual, /^[a-z0-9-]+$/, `${shot.id} has an invalid visual key`);
  assert.ok(["hook", "bridge", "proof", "detail", "close"].includes(shot.role), `${shot.id} has an invalid edit role`);
}

console.log("B-roll catalog audit passed: 50 shots across 5 families.");
