// Generates capture-manifest.json: every card across the three placeholder-backed
// collections (HyperFrames ecosystem, 28 finished projects, Remotion libraries)
// with its source URL and the asset path its preview should live at.
// This is the single source of truth for the auto-capture run.
import fs from "node:fs";
import vm from "node:vm";

const load = (file, name) => {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(file, "utf8"), ctx, { filename: file });
  return ctx.window[name];
};

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const targets = [];

// 1. HyperFrames ecosystem ledger (20)
for (const repo of load("ecosystem-data.js", "VIDEO_ECOSYSTEM").hyperframes) {
  targets.push({
    collection: "hf-ecosystem",
    title: repo.name,
    sourceUrl: repo.url,
    preview: `assets/community/ecosystem/${slug(repo.name)}.png`,
  });
}

// 2. The 28 finished projects (16 launch + 12 student)
const hf = load("data.js", "HF_CATALOG");
for (const name of hf.launchProjects) {
  targets.push({
    collection: "hf-launch",
    title: name,
    sourceUrl: `https://github.com/heygen-com/hyperframes-launches/tree/main/${name}`,
    preview: `assets/community/launch/${slug(name)}.png`,
  });
}
for (const name of hf.studentProjects) {
  targets.push({
    collection: "hf-student",
    title: name,
    sourceUrl: `https://github.com/nateherkai/hyperframes-student-kit/tree/main/video-projects/${name}`,
    preview: `assets/community/student/${slug(name)}.png`,
  });
}

// 3. Remotion community libraries (21) — carry existing previewUrl/motionUrl + examples
const rm = load("remotion-data.js", "REMOTION_CATALOG");
for (const repo of rm.repositories) {
  const preview = repo.previewUrl || `assets/remotion/community/${slug(repo.title)}.png`;
  targets.push({
    collection: "remotion-library",
    title: repo.title,
    sourceUrl: repo.sourceUrl,
    preview,
    video: repo.motionUrl || null,
    items: repo.examples || [],
    hasAsset: fs.existsSync(preview),
  });
}

fs.writeFileSync("capture-manifest.json", JSON.stringify({ generated: new Date().toISOString(), count: targets.length, targets }, null, 2));
const by = targets.reduce((m, t) => ((m[t.collection] = (m[t.collection] || 0) + 1), m), {});
console.log(`Wrote capture-manifest.json — ${targets.length} targets`, by);
