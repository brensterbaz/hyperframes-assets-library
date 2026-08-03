// Network validator: every external docs/source/media URL across all three
// catalogs must resolve. Run with `npm run check:links`. Non-zero exit on any
// failure so it can gate CI. Skips local (relative) paths — the build already
// validates those.
import fs from "node:fs";
import vm from "node:vm";

const load = (file, global) => { const c = { window: {} }; vm.runInNewContext(fs.readFileSync(file, "utf8"), c, { filename: file }); return c.window[global]; };
const FIELDS = ["docsUrl", "sourceUrl", "audioUrl", "url"];
const catalogs = [
  ["Remotion", "remotion-data.js", "REMOTION_CATALOG"],
  ["HyperFrames", "data.js", "HF_CATALOG"],
  ["Three.js", "three-data.js", "THREE_ATLAS"],
];

// url -> { framework, field, owners:Set }
const urls = new Map();
for (const [framework, file, global] of catalogs) {
  const data = load(file, global);
  for (const value of Object.values(data)) {
    if (!Array.isArray(value)) continue;
    for (const item of value) {
      if (!item || typeof item !== "object") continue;
      for (const field of FIELDS) {
        const u = item[field];
        if (typeof u === "string" && /^https?:\/\//.test(u)) {
          if (!urls.has(u)) urls.set(u, { framework, field, owners: new Set() });
          urls.get(u).owners.add(`${framework}:${item.name || item.title || item.id || "?"}`);
        }
      }
    }
  }
}

const entries = [...urls.entries()];
console.log(`Checking ${entries.length} unique external URLs across ${catalogs.length} catalogs…`);

async function check(url) {
  for (const method of ["HEAD", "GET"]) {
    try {
      const r = await fetch(url, { method, redirect: "follow", headers: { "user-agent": "Mozilla/5.0 asset-atlas-linkcheck" } });
      if (r.status !== 405) return r.status;
    } catch { /* try next */ }
  }
  return 0;
}

const failures = [];
const CONC = 12;
for (let i = 0; i < entries.length; i += CONC) {
  await Promise.all(entries.slice(i, i + CONC).map(async ([url, meta]) => {
    const status = await check(url);
    if (status < 200 || status >= 400) failures.push({ url, status, ...meta });
    process.stdout.write(status >= 200 && status < 400 ? "." : "x");
  }));
}
process.stdout.write("\n");

if (failures.length) {
  console.error(`\n${failures.length} broken link(s):`);
  for (const f of failures.sort((a, b) => a.framework.localeCompare(b.framework))) {
    console.error(`  [${f.status}] ${f.field}  ${f.url}\n         used by: ${[...f.owners].slice(0, 4).join(", ")}${f.owners.size > 4 ? ` (+${f.owners.size - 4})` : ""}`);
  }
  process.exit(1);
}
console.log(`All ${entries.length} external links resolve.`);
