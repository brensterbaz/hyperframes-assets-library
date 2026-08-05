import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import {
  buildRemotionBrowserData,
  buildRemotionIngestionCatalog,
  loadRemotionResearch,
  remotionLlmsSection,
  remotionMarkdown,
} from "./remotion-catalog.mjs";
import {
  buildThreeBrowserData,
  buildThreeIngestionCatalog,
  loadThreeResearch,
  threeLlmsSection,
  threeMarkdown,
} from "./three-catalog.mjs";
import {
  brollLlmsSection,
  brollMarkdown,
  buildBrollBrowserData,
  buildBrollIngestionCatalog,
} from "./broll-catalog.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");

function loadCatalog() {
  const sandbox = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, "data.js"), "utf8"), sandbox, { filename: "data.js" });
  if (!sandbox.window.HF_CATALOG) throw new Error("data.js did not expose window.HF_CATALOG");
  return sandbox.window.HF_CATALOG;
}

function urlFor(value) {
  return value ? `/${String(value).replace(/^\//, "")}` : null;
}

function humanize(value) {
  return String(value || "")
    .replace(/^\d+-/, "")
    .replaceAll("-", " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

function hyperframesReusePrompt(item, kind) {
  const title = item.title || humanize(item.name);
  const description = item.description ? ` The reference behavior is: ${item.description}` : "";
  const useCase = kind === "educational-template" ? "an educational scene"
    : kind === "motion-recipe" ? "an original motion study"
      : kind === "motion-template" ? "a reusable motion-graphics scene"
        : "a HyperFrames composition";
  return `Create ${useCase} inspired by “${title}” for [SUBJECT].${description} Replace all example content and branding, preserve the core motion idea, use deterministic seek-safe animation, and run npm run check before previewing.`;
}

function officialItem(item) {
  return {
    id: `official:${item.type}:${item.name}`,
    name: item.name,
    title: item.title,
    kind: item.type,
    collection: "official-registry",
    category: item.category,
    description: item.description,
    tags: item.tags || [],
    durationSeconds: item.duration,
    previewDurationSeconds: item.videoDuration || null,
    dimensions: item.dimensions,
    installCommand: item.command,
    previewUrl: urlFor(item.preview),
    motionUrl: urlFor(item.video),
    sourceUrl: item.sourceUrl,
    docsUrl: item.docsUrl,
  };
}

function communityItem(item, collection, kind) {
  return {
    id: `community:${collection}:${item.name}`,
    name: item.name,
    title: item.title,
    kind,
    collection,
    category: item.category || item.type || null,
    description: item.description || null,
    tags: item.tags || [],
    durationSeconds: item.videoDuration ?? item.duration ?? null,
    previewUrl: urlFor(item.preview),
    motionUrl: urlFor(item.video),
    sourceUrl: item.sourceUrl,
    reusePrompt: hyperframesReusePrompt(item, kind),
  };
}

function buildIngestionCatalog(data) {
  const ecosystem = JSON.parse(fs.readFileSync(path.join(root, "research", "hyperframes-ecosystem.json"), "utf8"));
  const collections = [
    { id: "official-registry", title: "Official HyperFrames Registry", license: "Apache-2.0" },
    { id: "official-examples", title: "Official Starter Examples", license: "Apache-2.0" },
    { id: "bundled-sfx", title: "Bundled Sound Effects", license: "See official repository" },
    { id: "motion-library", title: "HyperFrames Motion Library", license: "No license detected" },
    { id: "educational-catalog", title: "Hyperslides Educational Catalog", license: "MIT" },
    { id: "prompt-bank", title: "Xiaolan Motion Prompt Bank", license: "CC BY-NC-SA 4.0" },
    { id: "yuv-effects", title: "YUV.AI Effects Catalog", license: "MIT stated on catalog page; verify repository" },
    { id: "production-references", title: "Production Project References", license: "Varies by source; verify before reuse" },
    { id: "ecosystem-sources", title: "Verified Ecosystem Sources", license: "Varies by repository" },
  ];
  const items = [
    ...data.official.map(officialItem),
    ...data.examples.map((item) => ({
      id: `official:example:${item.name}`,
      name: item.name,
      title: item.title,
      kind: "starter-example",
      collection: "official-examples",
      category: item.category,
      description: item.description,
      tags: [],
      durationSeconds: item.duration,
      dimensions: item.dimensions,
      installCommand: item.command,
      previewUrl: urlFor(item.preview),
      motionUrl: urlFor(`assets/examples/${item.name}.mp4`),
      sourceUrl: item.sourceUrl,
      reusePrompt: `Create a HyperFrames project from the “${item.title}” starter for [SUBJECT]. Keep its ${item.description.toLowerCase()} direction, replace all example copy and media, tailor the pacing to [DURATION], and run npm run check before previewing.`,
    })),
    ...data.sfx.map((item) => ({
      id: `media:sfx:${item.name}`,
      name: item.name,
      title: item.title,
      kind: "sound-effect",
      collection: "bundled-sfx",
      category: "Audio",
      description: item.description,
      tags: ["audio", "sfx"],
      durationSeconds: item.duration,
      audioUrl: urlFor(item.audio),
      resolveCommand: item.command,
    })),
    ...data.motionLibrary.map((item) => communityItem(item, "motion-library", "motion-template")),
    ...data.education.map((item) => communityItem(item, "educational-catalog", "educational-template")),
    ...data.promptBank.map((item) => communityItem(item, "prompt-bank", "motion-recipe")),
    ...data.effects.ids.map((name) => ({
      id: `community:yuv-effects:${name}`,
      name,
      title: name,
      kind: "effect-id",
      collection: "yuv-effects",
      category: name.split(".")[0],
      description: "Live effect identifier in the YUV.AI HyperFrames-compatible catalog.",
      tags: ["effect", name.split(".")[0]],
      sourceUrl: "https://effects.yuv.ai",
      reusePrompt: `Apply the YUV.AI effect ID “${name}” to a HyperFrames scene for [SUBJECT]. Keep the effect subordinate to legibility, make its intensity and timing deterministic, and verify the source license before copying implementation code.`,
    })),
    ...data.launchProjects.map((name) => ({
      id: `community:production-reference:launches:${name}`,
      name,
      title: humanize(name),
      kind: "production-reference",
      collection: "production-references",
      category: "Official launches",
      description: "Finished HyperFrames production composition from the HeyGen launches repository.",
      tags: ["launch", "production", "reference"],
      sourceUrl: `https://github.com/heygen-com/hyperframes-launches/tree/main/${name}`,
      reusePrompt: `Study the “${humanize(name)}” HyperFrames launch project as a pacing and composition reference. Create an original launch video for [PRODUCT], replace every brand and media asset, and run npm run check before previewing.`,
    })),
    ...data.studentProjects.map((name) => ({
      id: `community:production-reference:student-kit:${name}`,
      name,
      title: humanize(name),
      kind: "production-reference",
      collection: "production-references",
      category: "Student kit",
      description: "Finished learning composition from the HyperFrames Student Kit.",
      tags: ["student", "production", "reference"],
      sourceUrl: `https://github.com/nateherkai/hyperframes-student-kit/tree/main/video-projects/${name}`,
      reusePrompt: `Use the “${humanize(name)}” Student Kit project as a technical reference for an original [FORMAT] video about [SUBJECT]. Replace AIS branding and media, preserve only reusable code patterns, and validate the finished composition.`,
    })),
    ...ecosystem.sources.map((source) => ({
      id: `ecosystem:${source.repo.toLowerCase().replaceAll("/", ":")}`,
      name: source.repo,
      title: source.name,
      kind: "ecosystem-source",
      collection: "ecosystem-sources",
      category: source.countLabel,
      description: source.description,
      tags: ["ecosystem", "github", source.countLabel],
      sourceUrl: source.url,
      installCommand: source.reuseCommand,
      reusePrompt: source.reusePrompt,
      licenseSignal: source.license,
      stars: source.stars || null,
      lastPush: source.lastPush || null,
      popularitySignal: source.popularitySignal || null,
    })),
  ];

  const licenses = new Map(collections.map((collection) => [collection.id, collection.license]));
  const standaloneItems = items.map((item) => ({ ...item, licenseSignal: item.licenseSignal || licenses.get(item.collection) || "Verify source" }));
  const motionCount = standaloneItems.filter((item) => item.motionUrl).length;
  return {
    schemaVersion: "1.0.0",
    title: "HyperFrames Asset Atlas",
    description: "Visual and machine-readable catalog of official HyperFrames registry assets, bundled SFX, starter projects, and curated community libraries.",
    generatedAt: data.generatedAt,
    officialCommit: data.officialCommit,
    cliVersion: data.cliVersion,
    sourceRepository: "https://github.com/heygen-com/hyperframes",
    ingestion: {
      preferredDocument: "/catalog.md",
      structuredData: "/catalog.json",
      llmIndex: "/llms.txt",
      health: "/health.json",
      apiAliases: ["/api/catalog", "/api/health", "/obsidian"],
    },
    stats: {
      items: standaloneItems.length,
      motionPreviews: motionCount,
      officialBlocks: data.official.filter((item) => item.type === "block").length,
      officialComponents: data.official.filter((item) => item.type === "component").length,
      starterExamples: data.examples.length,
      soundEffects: data.sfx.length,
      motionTemplates: data.motionLibrary.length,
      educationalTemplates: data.education.length,
      promptRecipes: data.promptBank.length,
      effectIds: data.effects.ids.length,
      productionProjects: data.launchProjects.length + data.studentProjects.length,
      ecosystemSources: ecosystem.sources.length,
    },
    collections,
    items: standaloneItems,
  };
}

function markdownFor(catalog) {
  const lines = [
    "---",
    "title: HyperFrames Asset Atlas",
    "type: asset-catalog",
    `generated: ${catalog.generatedAt}`,
    `official_commit: ${catalog.officialCommit}`,
    `hyperframes_cli: ${catalog.cliVersion}`,
    "tags:",
    "  - hyperframes",
    "  - video-assets",
    "  - motion-design",
    "  - mission-control",
    "ingestion_status: ready",
    "---",
    "",
    "# HyperFrames Asset Atlas",
    "",
    catalog.description,
    "",
    "## Ingestion entry points",
    "",
    "- Interactive atlas: [open the visual catalog](/)",
    "- Structured catalog: [catalog.json](/catalog.json)",
    "- LLM routing index: [llms.txt](/llms.txt)",
    "- Health and counts: [health.json](/health.json)",
    "",
    "## Snapshot",
    "",
    "| Metric | Count |",
    "| --- | ---: |",
    ...Object.entries(catalog.stats).map(([key, value]) => `| ${key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase())} | ${value} |`),
    "",
    "> Reuse rights vary by collection. Review the source repository and license field before copying an asset into production.",
    "",
  ];

  for (const collection of catalog.collections) {
    const items = catalog.items.filter((item) => item.collection === collection.id);
    lines.push(`## ${collection.title}`, "", `License signal: **${collection.license}** · ${items.length} entries`, "");
    for (const item of items) {
      lines.push(`### ${item.title}`, "", item.description || "No description supplied.", "");
      lines.push(`- ID: \`${item.id}\``);
      lines.push(`- Kind: \`${item.kind}\``);
      if (item.licenseSignal) lines.push(`- License signal: ${item.licenseSignal}`);
      if (item.category) lines.push(`- Category: ${item.category}`);
      if (item.tags?.length) lines.push(`- Tags: ${item.tags.map((tag) => `\`${tag}\``).join(", ")}`);
      if (item.stars) lines.push(`- GitHub stars at research date: ${item.stars}`);
      if (item.lastPush) lines.push(`- Last push observed: ${item.lastPush}`);
      if (item.popularitySignal) lines.push(`- Adoption signal: ${item.popularitySignal}`);
      if (item.installCommand) lines.push(`- Install: \`${item.installCommand}\``);
      if (item.resolveCommand) lines.push(`- Resolve: \`${item.resolveCommand}\``);
      if (item.durationSeconds != null) lines.push(`- Duration: ${item.durationSeconds}s`);
      if (item.dimensions) lines.push(`- Canvas: ${item.dimensions.width}×${item.dimensions.height}`);
      if (item.previewUrl) lines.push(`- Poster: [preview](${item.previewUrl})`);
      if (item.motionUrl) lines.push(`- Motion: [play preview](${item.motionUrl})`);
      if (item.audioUrl) lines.push(`- Audio: [play sound](${item.audioUrl})`);
      if (item.docsUrl) lines.push(`- Documentation: [catalog page](${item.docsUrl})`);
      if (item.sourceUrl) lines.push(`- Source: [repository or live catalog](${item.sourceUrl})`);
      if (item.reusePrompt) lines.push(`- Reuse prompt: ${item.reusePrompt}`);
      lines.push("");
    }
  }
  return `${lines.join("\n")}\n`;
}

function llmsFor(catalog) {
  return `# HyperFrames Asset Atlas

> A visual and machine-readable library of ${catalog.stats.items} HyperFrames-related assets with ${catalog.stats.motionPreviews} local motion previews.

## Canonical resources

- [Interactive catalog](/): Search, filter, preview motion, inspect licensing, and copy install commands.
- [Structured catalog](/catalog.json): Preferred source for Mission Control, agents, databases, and programmatic ingestion.
- [Obsidian document](/catalog.md): Markdown with YAML frontmatter, stable item IDs, source links, and local media links.
- [Health manifest](/health.json): Build status, schema version, snapshot commit, and verified counts.

## Ingestion guidance

Use catalog.json as the source of truth. Treat each object in items as an independent record keyed by id. Preserve collection and license metadata. Resolve relative media URLs against this site's deployment origin. The Markdown document is optimized for Obsidian import and human browsing.

## Scope

The official registry is complete at commit ${catalog.officialCommit}. Community sources are curated and their reuse rights vary. Do not infer a permissive license from public GitHub visibility.
`;
}

function validateMedia(catalog) {
  const missing = [];
  for (const item of catalog.items) {
    for (const key of ["previewUrl", "motionUrl", "audioUrl"]) {
      if (!item[key]) continue;
      if (/^https?:\/\//.test(item[key])) continue;
      const local = path.join(root, item[key].replace(/^\//, ""));
      if (!fs.existsSync(local)) missing.push(`${item.id}:${key}:${item[key]}`);
    }
  }
  if (missing.length) throw new Error(`Missing local media:\n${missing.join("\n")}`);
}

const data = loadCatalog();
const catalog = buildIngestionCatalog(data);
const ecosystemData = {
  hyperframes: JSON.parse(fs.readFileSync(path.join(root, "research", "hyperframes-ecosystem.json"), "utf8")).sources,
};
const remotionBrowser = buildRemotionBrowserData(loadRemotionResearch(root));
const remotionCatalog = buildRemotionIngestionCatalog(remotionBrowser);
const threeBrowser = buildThreeBrowserData(loadThreeResearch(root));
const threeCatalog = buildThreeIngestionCatalog(threeBrowser);
const brollBrowser = buildBrollBrowserData();
const brollCatalog = buildBrollIngestionCatalog(brollBrowser);
validateMedia(catalog);
validateMedia(remotionCatalog);

const frameworkIndex = {
  schemaVersion: "1.0.0",
  title: "Video Asset Atlas",
  generatedAt: catalog.generatedAt,
  frameworks: [
    {
      id: "hyperframes",
      title: catalog.title,
      interactive: "/",
      catalog: "/catalog.json",
      markdown: "/catalog.md",
      health: "/health.json",
      stats: catalog.stats,
    },
    {
      id: "remotion",
      title: remotionCatalog.title,
      interactive: "/remotion",
      catalog: "/remotion-catalog.json",
      markdown: "/remotion-catalog.md",
      health: "/remotion-health.json",
      stats: remotionCatalog.stats,
    },
    {
      id: "three",
      title: threeCatalog.title,
      interactive: "/three",
      catalog: "/three-catalog.json",
      markdown: "/three-catalog.md",
      health: "/three-health.json",
      stats: threeCatalog.stats,
    },
    {
      id: "broll",
      title: brollCatalog.title,
      interactive: "/broll",
      catalog: "/broll-catalog.json",
      markdown: "/broll-catalog.md",
      health: "/broll-health.json",
      stats: brollCatalog.stats,
    },
  ],
};

const generated = {
  "catalog.json": `${JSON.stringify(catalog, null, 2)}\n`,
  "catalog.md": markdownFor(catalog),
  "ecosystem-data.js": `window.VIDEO_ECOSYSTEM = ${JSON.stringify(ecosystemData, null, 2)};\n`,
  "remotion-data.js": `window.REMOTION_CATALOG = ${JSON.stringify(remotionBrowser, null, 2)};\n`,
  "remotion-catalog.json": `${JSON.stringify(remotionCatalog, null, 2)}\n`,
  "remotion-catalog.md": remotionMarkdown(remotionCatalog),
  "remotion-health.json": `${JSON.stringify({
    ok: true,
    schemaVersion: remotionCatalog.schemaVersion,
    generatedAt: remotionCatalog.generatedAt,
    officialCommit: remotionCatalog.officialCommit,
    remotionVersion: remotionCatalog.remotionVersion,
    stats: remotionCatalog.stats,
  }, null, 2)}\n`,
  "three-data.js": `window.THREE_ATLAS = ${JSON.stringify(threeBrowser, null, 2)};\n`,
  "three-catalog.json": `${JSON.stringify(threeCatalog, null, 2)}\n`,
  "three-catalog.md": threeMarkdown(threeCatalog),
  "three-health.json": `${JSON.stringify({
    ok: true,
    schemaVersion: threeCatalog.schemaVersion,
    generatedAt: threeCatalog.generatedAt,
    officialCommit: threeCatalog.officialCommit,
    threeVersion: threeCatalog.threeVersion,
    stats: threeCatalog.stats,
  }, null, 2)}\n`,
  "broll-data.js": `window.BROLL_CATALOG = ${JSON.stringify(brollBrowser, null, 2)};\n`,
  "broll-catalog.json": `${JSON.stringify(brollCatalog, null, 2)}\n`,
  "broll-catalog.md": brollMarkdown(brollCatalog),
  "broll-health.json": `${JSON.stringify({
    ok: true,
    schemaVersion: brollCatalog.schemaVersion,
    generatedAt: brollCatalog.generatedAt,
    stats: brollCatalog.stats,
  }, null, 2)}\n`,
  "atlas.json": `${JSON.stringify(frameworkIndex, null, 2)}\n`,
  "llms.txt": `${llmsFor(catalog)}\n${remotionLlmsSection(remotionCatalog)}\n${threeLlmsSection(threeCatalog)}\n${brollLlmsSection(brollCatalog)}`,
  "health.json": `${JSON.stringify({
    ok: true,
    schemaVersion: catalog.schemaVersion,
    generatedAt: catalog.generatedAt,
    officialCommit: catalog.officialCommit,
    stats: catalog.stats,
  }, null, 2)}\n`,
  "manifest.webmanifest": `${JSON.stringify({
    name: "Video Asset Atlas",
    short_name: "Asset Atlas",
    description: "Visual and machine-readable catalogs for HyperFrames, Remotion, Three.js and brand B-roll.",
    start_url: "/",
    display: "standalone",
    background_color: "#eeeae0",
    theme_color: "#11130f",
  }, null, 2)}\n`,
  "robots.txt": "User-agent: *\nAllow: /\n",
};

for (const [name, contents] of Object.entries(generated)) {
  fs.writeFileSync(path.join(root, name), contents);
}

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

for (const file of [
  "index.html", "styles.css", "app.js", "data.js", "preview.png",
  "remotion.html", "remotion.css", "remotion.js",
  "three.html", "three.css", "three-atlas.js",
  "broll.html", "broll.css", "broll.js",
  ...Object.keys(generated),
]) {
  fs.copyFileSync(path.join(root, file), path.join(dist, file));
}
fs.cpSync(path.join(root, "assets"), path.join(dist, "assets"), { recursive: true });
const threeVendor = path.join(dist, "vendor", "three");
fs.mkdirSync(path.join(threeVendor, "addons", "controls"), { recursive: true });
fs.copyFileSync(path.join(root, "node_modules", "three", "build", "three.module.min.js"), path.join(threeVendor, "three.module.min.js"));
fs.copyFileSync(path.join(root, "node_modules", "three", "build", "three.core.min.js"), path.join(threeVendor, "three.core.min.js"));
fs.copyFileSync(path.join(root, "node_modules", "three", "examples", "jsm", "controls", "OrbitControls.js"), path.join(threeVendor, "addons", "controls", "OrbitControls.js"));

console.log(JSON.stringify({
  output: dist,
  frameworks: 4,
  hyperframesItems: catalog.stats.items,
  hyperframesMotionPreviews: catalog.stats.motionPreviews,
  remotionItems: remotionCatalog.stats.items,
  remotionOfficialComponents: remotionCatalog.stats.officialComponents,
  threeItems: threeCatalog.stats.items,
  threeSpecimens: threeCatalog.stats.specimens,
  brollItems: brollCatalog.stats.items,
  copiedMediaFiles: fs.readdirSync(path.join(dist, "assets"), { recursive: true }).length,
}, null, 2));
