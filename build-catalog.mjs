import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const sourceRoot = process.env.HF_RESEARCH_SOURCE_ROOT || "/tmp/hf-assets-research.jwN90Z";
const here = path.dirname(decodeURIComponent(new URL(import.meta.url).pathname));
const assetsRoot = path.join(here, "assets");

const source = {
  official: path.join(sourceRoot, "official"),
  examples: path.join(sourceRoot, "examples"),
  motion: path.join(sourceRoot, "motion-library"),
  prompts: path.join(sourceRoot, "prompt-bank"),
  education: path.join(sourceRoot, "edu-catalog"),
  effects: path.resolve(here, "../../output/playwright/.playwright-cli/page-2026-08-02T15-55-02-496Z.png"),
};

for (const p of Object.values(source).slice(0, 5)) {
  if (!fs.existsSync(p)) throw new Error(`Missing research source: ${p}`);
}

function ensure(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function run(command, args) {
  execFileSync(command, args, { stdio: "ignore" });
}

function mediaDuration(file) {
  const value = execFileSync(
    "ffprobe",
    ["-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", file],
    { encoding: "utf8" },
  ).trim();
  return Number(Number(value).toFixed(1));
}

function titleCase(value) {
  return value
    .replace(/^\d+-/, "")
    .split("-")
    .map((part) => part ? part[0].toUpperCase() + part.slice(1) : part)
    .join(" ");
}

function slugHash(value) {
  let hash = 2166136261;
  for (const char of value) {
    hash ^= char.charCodeAt(0);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash >>> 0);
}

function categoryFor(name, tags = []) {
  const haystack = `${name} ${tags.join(" ")}`;
  if (/^caption-|captions/.test(haystack)) return "Captions";
  if (/^lt-|lower-third|ticker/.test(haystack)) return "Lower thirds";
  if (/^code-|developer|terminal|vscode/.test(haystack)) return "Code motion";
  if (/transition|dissolve|whip-pan|glitch|light-leak|ripple|vortex|lens|burn|iris|thermal|chromatic|cinematic-zoom|cross-warp/.test(haystack)) return "Transitions";
  if (/map|chart|flowchart|data|geography/.test(haystack)) return "Data & maps";
  if (/social|instagram|tiktok|youtube|reddit|spotify|x-post|notification/.test(haystack)) return "Social UI";
  if (/liquid-glass|vfx|3d|webgl|shader|device/.test(haystack)) return "VFX & 3D";
  if (/overlay|grain|shimmer|texture|vignette|motion-blur|parallax/.test(haystack)) return "Effects & overlays";
  if (/showcase|vpn|north-korea|nyc-paris|money-count|blue-sweater/.test(haystack)) return "Story showcases";
  if (/logo|branding|outro/.test(haystack)) return "Branding";
  return "Utility";
}

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

function walk(dir, wanted) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full, wanted));
    else if (wanted(full)) out.push(full);
  }
  return out;
}

function convertToJpeg(input, output, width = 720) {
  ensure(path.dirname(output));
  run("ffmpeg", ["-y", "-loglevel", "error", "-i", input, "-frames:v", "1", "-vf", `scale='min(${width},iw)':-2`, "-c:v", "mjpeg", "-q:v", "4", output]);
}

function transcodePreview(input, output, width = 720) {
  ensure(path.dirname(output));
  run("ffmpeg", [
    "-y", "-loglevel", "error", "-i", input, "-an",
    "-vf", `scale=${width}:-2,fps=24`,
    "-c:v", "libx264", "-preset", "medium", "-crf", "27",
    "-pix_fmt", "yuv420p", "-movflags", "+faststart", output,
  ]);
}

async function download(url, output) {
  const response = await fetch(url, { headers: { "user-agent": "HyperFrames-asset-research/1.0" } });
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  fs.writeFileSync(output, Buffer.from(await response.arrayBuffer()));
}

async function mapLimit(items, limit, fn) {
  const results = new Array(items.length);
  let cursor = 0;
  async function worker() {
    while (cursor < items.length) {
      const index = cursor++;
      results[index] = await fn(items[index], index);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}

function placeholderSvg(name, type) {
  const hue = slugHash(name) % 360;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="hsl(${hue} 70% 36%)"/><stop offset="1" stop-color="#10110f"/></linearGradient></defs><rect width="1280" height="720" fill="url(#g)"/><circle cx="1060" cy="130" r="240" fill="none" stroke="#d7ff43" stroke-width="2" opacity=".45"/><text x="72" y="110" fill="#d7ff43" font-family="monospace" font-size="24">${type.toUpperCase()}</text><text x="72" y="590" fill="#fff" font-family="sans-serif" font-weight="700" font-size="64">${name}</text></svg>`;
}

async function buildOfficial() {
  const items = [];
  for (const type of ["blocks", "components"]) {
    const dir = path.join(source.official, "registry", type);
    for (const manifest of walk(dir, (file) => file.endsWith("registry-item.json"))) {
      const meta = readJson(manifest);
      const normalizedType = type === "blocks" ? "block" : "component";
      items.push({
        name: meta.name,
        title: meta.title || titleCase(meta.name),
        description: meta.description || "Reusable HyperFrames registry item.",
        type: normalizedType,
        category: categoryFor(meta.name, meta.tags || []),
        tags: meta.tags || [],
        duration: meta.duration ?? null,
        dimensions: meta.dimensions ?? null,
        command: `npx hyperframes add ${meta.name}`,
        sourceUrl: `https://github.com/heygen-com/hyperframes/tree/main/registry/${type}/${meta.name}`,
        docsUrl: `https://hyperframes.heygen.com/catalog/${type}/${meta.name}`,
      });
    }
  }

  items.sort((a, b) => a.category.localeCompare(b.category) || a.title.localeCompare(b.title));
  const imageDir = path.join(assetsRoot, "official");
  const motionDir = path.join(assetsRoot, "official-motion");
  const tempDir = path.join(assetsRoot, ".tmp-official");
  ensure(imageDir);
  ensure(motionDir);
  ensure(tempDir);

  await mapLimit(items, 8, async (item) => {
    const plural = item.type === "block" ? "blocks" : "components";
    const remote = `https://static.heygen.ai/hyperframes-oss/docs/images/catalog/${plural}/${item.name}.png`;
    const temp = path.join(tempDir, `${item.name}.png`);
    const output = path.join(imageDir, `${item.name}.jpg`);
    try {
      if (!fs.existsSync(output)) {
        await download(remote, temp);
        convertToJpeg(temp, output);
      }
      item.preview = `assets/official/${item.name}.jpg`;
    } catch {
      const fallback = path.join(imageDir, `${item.name}.svg`);
      fs.writeFileSync(fallback, placeholderSvg(item.title, item.type));
      item.preview = `assets/official/${item.name}.svg`;
    } finally {
      if (fs.existsSync(temp)) fs.unlinkSync(temp);
    }

    // Official catalog renders are the most faithful lightweight way to show the
    // item without embedding a full HyperFrames runtime in this research page.
    // texture-mask-text is intentionally static and has no timeline render.
    if (item.name !== "texture-mask-text") {
      const remoteVideo = `https://static.heygen.ai/hyperframes-oss/docs/images/catalog/${plural}/${item.name}.mp4`;
      const tempVideo = path.join(tempDir, `${item.name}-source.mp4`);
      const videoOutput = path.join(motionDir, `${item.name}.mp4`);
      try {
        if (!fs.existsSync(videoOutput)) {
          await download(remoteVideo, tempVideo);
          transcodePreview(tempVideo, videoOutput);
        }
        item.video = `assets/official-motion/${item.name}.mp4`;
        item.videoDuration = mediaDuration(videoOutput);
      } catch (error) {
        console.warn(`Motion preview unavailable for ${item.name}: ${error.message}`);
        if (fs.existsSync(videoOutput)) fs.unlinkSync(videoOutput);
      } finally {
        if (fs.existsSync(tempVideo)) fs.unlinkSync(tempVideo);
      }
    }
  });
  fs.rmSync(tempDir, { recursive: true, force: true });
  return items;
}

function buildExamples() {
  const registry = readJson(path.join(source.official, "registry", "registry.json"));
  const supported = registry.items.filter((item) => item.type === "hyperframes:example").map((item) => item.name);
  const outputDir = path.join(assetsRoot, "examples");
  ensure(outputDir);
  return supported.map((name) => {
    const manifestPath = path.join(source.official, "registry", "examples", name, "registry-item.json");
    const meta = readJson(manifestPath);
    const contact = path.join(source.examples, name, "snapshots", "contact-sheet.jpg");
    const output = path.join(outputDir, `${name}.jpg`);
    convertToJpeg(contact, output, 900);
    return {
      name,
      title: meta.title || titleCase(name),
      description: meta.description,
      type: "starter example",
      category: "Starter examples",
      duration: meta.duration,
      dimensions: meta.dimensions,
      command: `npx hyperframes init my-video --example ${name}`,
      preview: `assets/examples/${name}.jpg`,
      sourceUrl: `https://github.com/heygen-com/hyperframes/tree/main/registry/examples/${name}`,
    };
  });
}

function buildSfx() {
  const base = path.join(source.official, "skills", "media-use", "audio", "assets", "sfx");
  const manifest = readJson(path.join(base, "manifest.json"));
  const outputDir = path.join(assetsRoot, "sfx");
  ensure(outputDir);
  return Object.entries(manifest).map(([name, meta]) => {
    fs.copyFileSync(path.join(base, meta.file), path.join(outputDir, meta.file));
    return {
      name,
      title: titleCase(name),
      description: meta.description,
      duration: meta.duration,
      audio: `assets/sfx/${meta.file}`,
      waveformSeed: slugHash(name),
      command: `resolve --type sfx --intent "${name}"`,
    };
  });
}

function buildMotionLibrary() {
  const catalog = readJson(path.join(source.motion, "catalog.json"));
  const outputDir = path.join(assetsRoot, "community", "motion-library");
  ensure(outputDir);
  return catalog.templates.map((item) => {
    const inputVideo = path.join(source.motion, item.preview.replace(/^\//, ""));
    const extension = path.extname(inputVideo);
    const videoOut = path.join(outputDir, `${item.id}${extension}`);
    const posterOut = path.join(outputDir, `${item.id}.jpg`);
    fs.copyFileSync(inputVideo, videoOut);
    if (!fs.existsSync(posterOut)) {
      run("ffmpeg", ["-y", "-loglevel", "error", "-ss", String(Math.min(2.5, item.duration * 0.45)), "-i", inputVideo, "-frames:v", "1", "-vf", "scale='min(720,iw)':-2", "-c:v", "mjpeg", "-q:v", "4", posterOut]);
    }
    return {
      name: item.id,
      title: titleCase(item.id),
      nativeTitle: item.name,
      description: item.description,
      category: item.category,
      tags: item.tags,
      duration: item.duration,
      formats: item.formats,
      preview: `assets/community/motion-library/${item.id}.jpg`,
      video: `assets/community/motion-library/${item.id}${extension}`,
      sourceUrl: `https://github.com/nutllwhy/hyperframes-motion-library/tree/main/templates/${item.id}`,
    };
  });
}

function buildPromptBank() {
  const gifDir = path.join(source.prompts, "assets", "gifs");
  const outputDir = path.join(assetsRoot, "community", "prompt-bank");
  ensure(outputDir);
  const mdFiles = walk(
    source.prompts,
    (file) =>
      file.endsWith(".md") &&
      !path.relative(source.prompts, file).startsWith(`assets${path.sep}`),
  );
  const routeBySlug = new Map();
  for (const file of mdFiles) {
    const base = path.basename(file, ".md").replace(/^\d+-/, "");
    routeBySlug.set(base, path.relative(source.prompts, file));
  }
  return fs.readdirSync(gifDir).filter((file) => file.endsWith(".gif")).sort().map((file) => {
    const name = path.basename(file, ".gif");
    const route = routeBySlug.get(name) || "README.md";
    const category = route.includes("/") ? route.split("/")[0] : "reference";
    const output = path.join(outputDir, `${name}.jpg`);
    const videoOutput = path.join(outputDir, `${name}.mp4`);
    if (!fs.existsSync(output)) convertToJpeg(path.join(gifDir, file), output);
    if (!fs.existsSync(videoOutput)) transcodePreview(path.join(gifDir, file), videoOutput);
    return {
      name,
      title: titleCase(name),
      category: titleCase(category),
      preview: `assets/community/prompt-bank/${name}.jpg`,
      video: `assets/community/prompt-bank/${name}.mp4`,
      videoDuration: mediaDuration(videoOutput),
      sourceUrl: `https://github.com/cindyxu1030/xiaolan-prompt-bank/blob/main/${route}`,
    };
  });
}

function firstDescription(readme) {
  if (!fs.existsSync(readme)) return "Variable-native educational motion template.";
  const lines = fs.readFileSync(readme, "utf8").split(/\r?\n/);
  return lines.find((line) => line.trim() && !line.startsWith("#") && !line.startsWith("!") && !line.startsWith("[") && !line.startsWith("-"))?.trim() || "Variable-native educational motion template.";
}

function buildEducation() {
  const base = path.join(source.education, "templates_10_26");
  const previewDir = path.join(base, "previews");
  const previewVideos = fs.readdirSync(previewDir).filter((file) => file.endsWith(".mp4"));
  const outputDir = path.join(assetsRoot, "community", "education");
  ensure(outputDir);
  return fs.readdirSync(base, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && entry.name !== "previews" && fs.existsSync(path.join(base, entry.name, "composition.html")))
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((entry) => {
      const name = entry.name;
      const previewSource = path.join(base, name, "v2-base-blue.png");
      const output = path.join(outputDir, `${name}.jpg`);
      const stem = name.replace(/^\d+-/, "");
      const videoFile = previewVideos.find((file) => path.basename(file, ".mp4") === name)
        || previewVideos.find((file) => path.basename(file, ".mp4") === stem)
        || previewVideos.find((file) => path.basename(file, ".mp4").startsWith(name))
        || previewVideos.find((file) => path.basename(file, ".mp4").startsWith(stem));
      const videoOutput = path.join(outputDir, `${name}.mp4`);
      if (fs.existsSync(previewSource)) convertToJpeg(previewSource, output);
      else fs.writeFileSync(path.join(outputDir, `${name}.svg`), placeholderSvg(titleCase(name), "education"));
      if (videoFile && !fs.existsSync(videoOutput)) transcodePreview(path.join(previewDir, videoFile), videoOutput);
      return {
        name,
        title: titleCase(name),
        description: firstDescription(path.join(base, name, "README.md")),
        type: /^\d+-/.test(name) ? "V4 base" : "V4 variant",
        preview: fs.existsSync(output) ? `assets/community/education/${name}.jpg` : `assets/community/education/${name}.svg`,
        ...(videoFile ? {
          video: `assets/community/education/${name}.mp4`,
          videoDuration: mediaDuration(videoOutput),
        } : {}),
        sourceUrl: `https://github.com/dgcruzing/hyperslides-hyperframes-educational-catalog/tree/main/templates_10_26/${name}`,
      };
    });
}

function buildEffects() {
  const html = fs.readFileSync(path.join(sourceRoot, "effects-yuv", "index.html"), "utf8");
  const ids = [...new Set([...html.matchAll(/data-id="([^"]+)"/g)].map((match) => match[1]))];
  const grouped = {};
  for (const id of ids) {
    const group = id.split(".")[0];
    (grouped[group] ||= []).push(id);
  }
  const outputDir = path.join(assetsRoot, "community", "effects-yuv");
  ensure(outputDir);
  if (fs.existsSync(source.effects)) convertToJpeg(source.effects, path.join(outputDir, "catalog.jpg"), 1200);
  return { ids, grouped, preview: "assets/community/effects-yuv/catalog.jpg" };
}

function repoDirsWithIndex(base) {
  if (!fs.existsSync(base)) return [];
  return fs.readdirSync(base, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && fs.existsSync(path.join(base, entry.name, "index.html")))
    .map((entry) => entry.name)
    .sort();
}

async function main() {
  ensure(assetsRoot);
  const official = await buildOfficial();
  const examples = buildExamples();
  const sfx = buildSfx();
  const motionLibrary = buildMotionLibrary();
  const promptBank = buildPromptBank();
  const education = buildEducation();
  const effects = buildEffects();

  const data = {
    generatedAt: "2026-08-02",
    officialCommit: "74fadf69c464c0e0658bd7a6b740986fc3aceba8",
    cliVersion: "0.7.88",
    official,
    examples,
    sfx,
    motionLibrary,
    promptBank,
    education,
    effects,
    launchProjects: repoDirsWithIndex(path.join(sourceRoot, "launches")),
    studentProjects: repoDirsWithIndex(path.join(sourceRoot, "student-kit", "video-projects")),
  };
  fs.writeFileSync(path.join(here, "data.js"), `window.HF_CATALOG = ${JSON.stringify(data, null, 2)};\n`);
  console.log(JSON.stringify({
    official: official.length,
    blocks: official.filter((item) => item.type === "block").length,
    components: official.filter((item) => item.type === "component").length,
    examples: examples.length,
    sfx: sfx.length,
    motionLibrary: motionLibrary.length,
    promptBank: promptBank.length,
    education: education.length,
    effects: effects.ids.length,
  }, null, 2));
}

await main();
