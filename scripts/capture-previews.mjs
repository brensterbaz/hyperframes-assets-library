// Phase 2 capture engine. For each manifest target, try to pull an authentic
// preview from the repo's README (first non-badge image or video). Repos whose
// README has no usable media are reported as needing screenshot-based capture.
// Writes captured files under assets/captured/<collection>/ and a results log.
import fs from "node:fs";
import path from "node:path";

const manifest = JSON.parse(fs.readFileSync("capture-manifest.json", "utf8"));
const UA = { headers: { "user-agent": "Mozilla/5.0 asset-atlas-capture" } };
const BADGE = /shields\.io|badge|img\.badgesize|codecov|circleci|travis-ci|githubusercontent\.com\/.*\/(workflows|actions)|licensebuttons|vercel\.com\/button|deploy/i;

const parseRepo = (url = "") => {
  const m = url.match(/github\.com\/([^/]+)\/([^/#?]+)/);
  return m ? { owner: m[1], repo: m[2].replace(/\.git$/, "") } : null;
};

async function fetchReadme(owner, repo) {
  for (const branch of ["HEAD", "main", "master"]) {
    for (const name of ["README.md", "readme.md", "Readme.md"]) {
      const r = await fetch(`https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${name}`, UA).catch(() => null);
      if (r && r.ok) return { text: await r.text(), branch };
    }
  }
  return null;
}

function extractMedia(md, owner, repo, branch) {
  const urls = [];
  const push = (u) => { if (u && !BADGE.test(u)) urls.push(u); };
  for (const m of md.matchAll(/!\[[^\]]*\]\(([^)\s]+)/g)) push(m[1]);
  for (const m of md.matchAll(/<img[^>]+src=["']([^"']+)/gi)) push(m[1]);
  for (const m of md.matchAll(/<video[^>]+src=["']([^"']+)/gi)) push(m[1]);
  for (const m of md.matchAll(/(https?:\/\/[^\s)"']+\.(?:mp4|webm|gif))/gi)) push(m[1]);
  const resolve = (u) => {
    if (/^https?:/.test(u)) return u;
    return `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${u.replace(/^\.?\//, "")}`;
  };
  // Prefer video/gif (motion), then images
  const resolved = urls.map(resolve);
  const motion = resolved.find((u) => /\.(mp4|webm|gif)(\?|$)/i.test(u));
  const image = resolved.find((u) => /\.(png|jpe?g|webp)(\?|$)/i.test(u));
  return { motion, image, first: resolved[0] };
}

async function download(url, destBase) {
  const r = await fetch(url, UA).catch(() => null);
  if (!r || !r.ok) return null;
  const type = r.headers.get("content-type") || "";
  if (!/^(image|video)\//.test(type)) return null;
  const buf = Buffer.from(await r.arrayBuffer());
  if (buf.length < 3000) return null; // skip tiny/badge-ish
  const ext = { "image/png": ".png", "image/jpeg": ".jpg", "image/gif": ".gif", "image/webp": ".webp", "video/mp4": ".mp4", "video/webm": ".webm" }[type.split(";")[0]] || path.extname(url).slice(0, 5) || ".bin";
  const dest = destBase + ext;
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, buf);
  return { dest, type, bytes: buf.length };
}

const results = [];
for (const t of manifest.targets) {
  if (t.hasAsset) { results.push({ ...t, status: "already" }); continue; }
  const info = parseRepo(t.sourceUrl);
  if (!info) { results.push({ title: t.title, collection: t.collection, status: "no-repo" }); continue; }
  const readme = await fetchReadme(info.owner, info.repo);
  if (!readme) { results.push({ title: t.title, collection: t.collection, status: "no-readme" }); continue; }
  const media = extractMedia(readme.text, info.owner, info.repo, readme.branch);
  const pick = media.motion || media.image || media.first;
  if (!pick) { results.push({ title: t.title, collection: t.collection, status: "no-media" }); continue; }
  const base = `assets/captured/${t.collection}/${path.basename(t.preview).replace(/\.\w+$/, "")}`;
  const got = await download(pick, base);
  results.push({ title: t.title, collection: t.collection, status: got ? "captured" : "download-failed", src: pick, file: got?.dest, bytes: got?.bytes });
  process.stdout.write(got ? "." : "x");
}
process.stdout.write("\n");
fs.writeFileSync("capture-results.json", JSON.stringify(results, null, 2));
const by = results.reduce((m, r) => ((m[r.status] = (m[r.status] || 0) + 1), m), {});
console.log("capture results:", by);
