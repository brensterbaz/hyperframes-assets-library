// Auto-derives a valid, visible param object for every effect by calling its
// factory and repairing whatever the validation error complains about.
import fs from "node:fs";
import vm from "node:vm";
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync("../remotion-data.js", "utf8"), ctx);
const effects = ctx.window.REMOTION_CATALOG.items.filter((i) => i.collection === "effects");
const camel = (n) => n.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
const moduleFor = (n) => (n === "uv-translate" || n === "xy-translate") ? "translate" : n;

// Strong, in-range starting values so adjustment effects aren't identity.
const SEED = {
  blur: { radius: 16 }, brightness: { amount: 1 }, contrast: { amount: 1 },
  saturation: { amount: 1 }, tint: { color: "#ff2d78", amount: 0.85 },
  "uv-translate": { u: 0.1, v: 0.06 }, "xy-translate": { x: 90, y: 45 }, hue: { degrees: 150 }, pixelate: { blockSize: 16 },
  scale: { scale: 1.35 }, starburst: { rays: 8 },
};

function repair(msg, params) {
  const field = (msg.match(/"([^"]+)"/) || [])[1];
  if (!field) return false;
  if (/at least 2 colors|array with at least/.test(msg)) params[field] = ["#5fe4ff", "#ff2d78", "#ffcf6b"];
  else if (/\[number, number\]/.test(msg)) params[field] = [0.5, 0.5];
  else { const le = msg.match(/<=\s*([-0-9.]+)/), ge = msg.match(/>=\s*([-0-9.]+)/);
    if (le) params[field] = Number(le[1]); else if (ge) params[field] = Number(ge[1]);
    else if (/string|color/.test(msg)) params[field] = "#5fe4ff";
    else params[field] = 0.5; }
  return true;
}

const out = {};
for (const e of effects) {
  const mod = await import(`@remotion/effects/${moduleFor(e.name)}`);
  const factory = mod[camel(e.name)];
  let params = { ...(SEED[e.name] || {}) };
  let ok = false;
  for (let i = 0; i < 20; i++) {
    try { factory(params); ok = true; break; }
    catch (err) { if (!repair(err.message, params)) break; }
  }
  out[e.name] = ok ? params : null;
  if (!ok) console.log("UNRESOLVED:", e.name);
}
fs.writeFileSync("effect-params.json", JSON.stringify(out, null, 2));
const unresolved = Object.values(out).filter((v) => v === null).length;
console.log(`Derived params for ${effects.length - unresolved}/${effects.length} effects`);
