// Wires captured previews durably into the build sources so `npm run build`
// regenerates ecosystem-data.js / remotion-data.js with them.
//  - remotion repos: set `image` in research/remotion-sources.json
//  - hf ecosystem:   set `preview` in research/hyperframes-ecosystem.json
import fs from "node:fs";
import path from "node:path";

const results = JSON.parse(fs.readFileSync("capture-results.json", "utf8")).filter((r) => r.status === "captured" && r.file);
const manifest = JSON.parse(fs.readFileSync("capture-manifest.json", "utf8"));
const urlByTitle = new Map(manifest.targets.map((t) => [t.collection + "|" + t.title, t.sourceUrl]));
const norm = (u = "") => u.toLowerCase().replace(/\.git$/, "").replace(/\/+$/, "").replace(/^https?:\/\//, "");
const repoKey = (u = "") => { const m = norm(u).match(/github\.com\/([^/]+\/[^/]+)/); return m ? m[1] : norm(u); };

const remotionSources = JSON.parse(fs.readFileSync("research/remotion-sources.json", "utf8"));
const ecosystem = JSON.parse(fs.readFileSync("research/hyperframes-ecosystem.json", "utf8"));
const wired = { remotion: 0, ecosystem: 0, unmatched: [] };

for (const r of results) {
  const sourceUrl = urlByTitle.get(r.collection + "|" + r.title);
  const finalDir = r.collection === "remotion-library" ? "assets/remotion/community" : "assets/community/ecosystem";
  const finalPath = path.join(finalDir, path.basename(r.file));
  fs.mkdirSync(finalDir, { recursive: true });
  fs.copyFileSync(r.file, finalPath);

  if (r.collection === "remotion-library") {
    const repo = remotionSources.repositories.find((x) => repoKey(x.url) === repoKey(sourceUrl));
    if (repo) { repo.image = finalPath; wired.remotion++; } else wired.unmatched.push(r.title);
  } else {
    const src = ecosystem.sources.find((x) => repoKey(x.url) === repoKey(sourceUrl));
    if (src) { src.preview = finalPath; wired.ecosystem++; } else wired.unmatched.push(r.title);
  }
}

fs.writeFileSync("research/remotion-sources.json", JSON.stringify(remotionSources, null, 2) + "\n");
fs.writeFileSync("research/hyperframes-ecosystem.json", JSON.stringify(ecosystem, null, 2) + "\n");
console.log("wired previews:", wired);
