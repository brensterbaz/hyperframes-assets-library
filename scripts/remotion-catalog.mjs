import fs from "node:fs";
import path from "node:path";

const titleOverrides = {
  "crosswarp": "Crosswarp",
  "iframe": "IFrame",
  "tv-signal-off": "TV Signal Off",
  "ui-switch": "UI Switch",
  "windows-xp-error": "Windows XP Error",
  "omg-hell-nah": "OMG Hell Nah",
  "nelly-ahh": "Nelly Ahh",
  "uv-translate": "UV Translate",
  "xy-translate": "XY Translate"
};

const camelOverrides = {
  "crosswarp": "crosswarp",
  "iframe": "IFrame",
  "tv-signal-off": "tvSignalOff",
  "ui-switch": "uiSwitch",
  "windows-xp-error": "windowsXpError",
  "omg-hell-nah": "omgHellNah",
  "oh-my-god-vine": "ohMyGodVine"
};

const transitionClips = new Set([
  "book-flip", "cross-zoom", "crosswarp", "dissolve", "dreamy-zoom",
  "film-burn", "linear-blur", "ripple", "swap", "zoom-blur", "zoom-in-out"
]);

function titleCase(name) {
  if (titleOverrides[name]) return titleOverrides[name];
  return name.split("-").map((part) => part ? part[0].toUpperCase() + part.slice(1) : part).join(" ");
}

function camelCase(name) {
  if (camelOverrides[name]) return camelOverrides[name];
  return name.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
}

function remotionSfxUrl(name) {
  const fileName = name === "ui-switch" ? "switch" : name;
  return `https://remotion.media/${fileName}.wav`;
}

// Real Remotion docs slugs for component/integration pages whose slug is not a
// plain kebab of the symbol (verified against remotion.dev).
const componentDocsOverrides = {
  "canvas-image": "canvasimage",
  "offthread-video": "offthreadvideo",
  "animated-image": "animatedimage",
  "rive-canvas": "rive",
  "trail": "motion-blur/trail",
  "camera-motion-blur": "motion-blur/camera-motion-blur",
  "light-leak": "light-leaks/light-leak",
};

function docsUrl(collection, name) {
  const routes = {
    core: `https://www.remotion.dev/docs/${componentDocsOverrides[name] || name}`,
    media: `https://www.remotion.dev/docs/media/${name}`,
    integrations: `https://www.remotion.dev/docs/${componentDocsOverrides[name] || name}`,
    effects: `https://www.remotion.dev/docs/effects/${name}`,
    transitions: `https://www.remotion.dev/docs/transitions/presentations/${name}`,
    shapes: `https://www.remotion.dev/docs/shapes/${name}`,
    annotations: `https://www.remotion.dev/docs/rough-notation/${name}`,
    "sound-effects": `https://www.remotion.dev/docs/sfx/${name}`,
  };
  return routes[collection];
}

function sourceUrl(source, collection) {
  const packageFolder = {
    core: "core",
    media: "media",
    integrations: null,
    effects: "effects",
    transitions: "transitions",
    shapes: "shapes",
    annotations: "rough-notation",
    "sound-effects": "sfx",
  }[collection];
  return packageFolder
    ? `${source.officialRepository}/tree/${source.officialCommit}/packages/${packageFolder}`
    : source.officialRepository;
}

function packageForIntegration(item) {
  return item.package || "remotion";
}

function installCommand(packageName) {
  return packageName === "remotion" ? "npm install remotion" : `npm install ${packageName}`;
}

function normalizeObjectItem(source, collection, item, packageName) {
  const itemPackage = item.package || packageName || "remotion";
  const deprecated = Boolean(item.deprecated);
  return {
    id: `remotion:${collection.id}:${item.name}`,
    framework: "remotion",
    name: item.name,
    title: item.title,
    symbol: item.symbol,
    kind: collection.id === "integrations" ? "integration-component" : "component",
    collection: collection.id,
    collectionTitle: collection.title,
    package: itemPackage,
    description: item.description,
    tags: [collection.id, itemPackage, deprecated ? "deprecated" : "official"],
    docsUrl: docsUrl(collection.id, item.name),
    sourceUrl: sourceUrl(source, collection.id),
    installCommand: installCommand(itemPackage),
    importHint: `import {${item.symbol}} from "${itemPackage}";`,
    licenseSignal: source.licenseSignal,
    visual: item.visual,
    deprecated,
    previewUrl: null,
    motionUrl: null,
  };
}

function normalizeNameItem(source, collection, name) {
  const title = titleCase(name);
  const packageName = collection.package;
  const common = {
    id: `remotion:${collection.id}:${name}`,
    framework: "remotion",
    name,
    collection: collection.id,
    collectionTitle: collection.title,
    package: packageName,
    tags: [collection.id, packageName, "official"],
    docsUrl: docsUrl(collection.id, name),
    sourceUrl: sourceUrl(source, collection.id),
    installCommand: installCommand(packageName),
    licenseSignal: source.licenseSignal,
    deprecated: false,
  };

  if (collection.id === "effects") {
    const symbol = camelCase(name);
    // uvTranslate and xyTranslate both ship from the `translate` module in 4.0.504.
    const effectModule = (name === "uv-translate" || name === "xy-translate") ? "translate" : name;
    return {
      ...common,
      title,
      symbol: `${symbol}()`,
      kind: "canvas-effect",
      description: `${title} canvas effect for CanvasImage, HtmlInCanvas and other effect-compatible media.`,
      importHint: `import {${symbol}} from "@remotion/effects/${effectModule}";`,
      previewUrl: `assets/remotion/effects/${name}.jpg`,
      motionUrl: `assets/remotion/effects-motion/${name}.mp4`,
      videoDuration: 2,
      visual: `effect-${name}`,
    };
  }

  if (collection.id === "transitions") {
    const symbol = camelCase(name);
    return {
      ...common,
      title,
      symbol: `${symbol}()`,
      kind: "transition-presentation",
      description: `${title} presentation for TransitionSeries, paired with springTiming() or linearTiming().`,
      importHint: `import {${symbol}} from "@remotion/transitions/${name}";`,
      previewUrl: null,
      motionUrl: transitionClips.has(name) ? `assets/remotion/transitions/${name}.mp4` : null,
      visual: `transition-${name}`,
    };
  }

  if (collection.id === "shapes") {
    const symbol = title.replaceAll(" ", "");
    return {
      ...common,
      title,
      symbol: `<${symbol}>`,
      kind: "shape-component",
      description: `${title} SVG component with animatable geometry, fill, stroke and path controls.`,
      importHint: `import {${symbol}} from "@remotion/shapes";`,
      previewUrl: null,
      motionUrl: null,
      visual: `shape-${name}`,
    };
  }

  if (collection.id === "annotations") {
    const symbol = title.replaceAll(" ", "");
    return {
      ...common,
      title,
      symbol: `<${symbol}>`,
      kind: "annotation-component",
      description: `Hand-drawn ${title.toLowerCase()} annotation synchronized with Remotion frames.`,
      importHint: `import {${symbol}} from "@remotion/rough-notation";`,
      previewUrl: null,
      motionUrl: null,
      visual: `annotation-${name}`,
    };
  }

  const symbol = camelCase(name);
  return {
    ...common,
    title,
    symbol,
    kind: "sound-effect",
    description: `Official ${title} sound constant hosted on remotion.media for use with <Audio>.`,
    importHint: `import {${symbol}} from "@remotion/sfx";`,
    audioUrl: remotionSfxUrl(name),
    previewUrl: null,
    motionUrl: null,
    visual: "audio-waveform",
  };
}

function normalizeTemplate(template) {
  return {
    id: `remotion:template:${template.name}`,
    framework: "remotion",
    name: template.name,
    title: template.title,
    symbol: template.title,
    kind: "starter-template",
    collection: "templates",
    collectionTitle: "Official starter templates",
    package: "create-video",
    description: template.description,
    tags: ["template", "official", template.name],
    docsUrl: `https://www.remotion.dev/templates/${template.name}`,
    sourceUrl: template.source,
    installCommand: `npx create-video@latest --template ${template.name}`,
    importHint: null,
    licenseSignal: template.license || (template.source.includes("/remotion/tree/")
      ? "Remotion License — check current terms"
      : "No license detected in standalone repository; verify before reuse"),
    previewUrl: `assets/remotion/templates/${template.name}.png`,
    motionUrl: null,
    visual: "template",
    deprecated: false,
    reusePrompt: `Start a Remotion project from the “${template.title}” template for [SUBJECT]. ${template.description} Replace all example content and media, animate only from useCurrentFrame() with interpolate() or spring(), keep the composition deterministic, and preview the result in Remotion Studio.`,
  };
}

function normalizeRepository(repo) {
  return {
    id: `remotion:community:${repo.repo.toLowerCase().replaceAll("/", ":")}`,
    framework: "remotion",
    name: repo.repo,
    title: repo.name,
    symbol: repo.repo,
    kind: "community-library",
    collection: "community",
    collectionTitle: "Community libraries",
    package: null,
    description: repo.description,
    tags: ["community", "github", ...(repo.examples || [])],
    docsUrl: null,
    sourceUrl: repo.url,
    installCommand: repo.installCommand || `git clone https://github.com/${repo.repo}.git`,
    importHint: null,
    licenseSignal: repo.license,
    previewUrl: repo.image || null,
    motionUrl: null,
    visual: "community",
    deprecated: false,
    count: repo.count,
    countLabel: repo.countLabel,
    stars: repo.stars || null,
    lastPush: repo.lastPush || null,
    popularitySignal: repo.popularitySignal || null,
    examples: repo.examples || [],
    reusePrompt: `Use ${repo.name} to create an original Remotion scene for [SUBJECT]. Start from the closest reusable example (${(repo.examples || []).slice(0, 3).join(", ") || "select one from the repository"}), replace all example content and branding, drive motion with useCurrentFrame(), and verify the repository and Remotion license terms before production use.`,
  };
}

export function loadRemotionResearch(root) {
  return JSON.parse(fs.readFileSync(path.join(root, "research", "remotion-sources.json"), "utf8"));
}

export function buildRemotionBrowserData(source) {
  const collectionItems = source.collections.flatMap((collection) => {
    return collection.items.map((item) => typeof item === "string"
      ? normalizeNameItem(source, collection, item)
      : normalizeObjectItem(source, collection, item, collection.package));
  });
  const templates = source.templates.map(normalizeTemplate);
  const repositories = source.repositories.map(normalizeRepository);
  const items = [...collectionItems, ...templates, ...repositories];
  const official = collectionItems.filter((item) => item.collection !== "sound-effects");

  return {
    schemaVersion: source.schemaVersion,
    generatedAt: source.generatedAt,
    version: source.version,
    officialCommit: source.officialCommit,
    officialRepository: source.officialRepository,
    officialDocs: source.officialDocs,
    stats: {
      items: items.length,
      officialComponents: official.length,
      coreAndMedia: collectionItems.filter((item) => ["core", "media", "integrations"].includes(item.collection)).length,
      effects: collectionItems.filter((item) => item.collection === "effects").length,
      transitions: collectionItems.filter((item) => item.collection === "transitions").length,
      shapesAndAnnotations: collectionItems.filter((item) => ["shapes", "annotations"].includes(item.collection)).length,
      templates: templates.length,
      soundEffects: collectionItems.filter((item) => item.collection === "sound-effects").length,
      communityLibraries: repositories.length,
      cachedOfficialPreviews: items.filter((item) => item.previewUrl || item.motionUrl).length,
      motionClips: items.filter((item) => item.motionUrl).length,
    },
    collections: source.collections.map((collection) => ({
      id: collection.id,
      title: collection.title,
      package: collection.package || null,
      count: collectionItems.filter((item) => item.collection === collection.id).length,
    })),
    items,
    official,
    templates,
    soundEffects: collectionItems.filter((item) => item.collection === "sound-effects"),
    repositories,
  };
}

export function buildRemotionIngestionCatalog(browser) {
  return {
    schemaVersion: browser.schemaVersion,
    title: "Remotion Component Atlas",
    description: "Visual and machine-readable catalog of official Remotion renderable components, effects, transitions, shapes, templates, sound constants, and curated community libraries.",
    generatedAt: browser.generatedAt,
    officialCommit: browser.officialCommit,
    remotionVersion: browser.version,
    sourceRepository: browser.officialRepository,
    officialDocs: browser.officialDocs,
    ingestion: {
      interactive: "/remotion",
      structuredData: "/remotion-catalog.json",
      markdown: "/remotion-catalog.md",
      health: "/remotion-health.json",
      apiAliases: ["/api/remotion/catalog", "/api/remotion/health", "/remotion/obsidian"],
    },
    stats: browser.stats,
    collections: [
      ...browser.collections,
      {id: "templates", title: "Official starter templates", package: "create-video", count: browser.templates.length},
      {id: "community", title: "Community libraries", package: null, count: browser.repositories.length},
    ],
    items: browser.items,
  };
}

export function remotionMarkdown(catalog) {
  const lines = [
    "---",
    "title: Remotion Component Atlas",
    "type: asset-catalog",
    "framework: remotion",
    `generated: ${catalog.generatedAt}`,
    `official_commit: ${catalog.officialCommit}`,
    `remotion_version: ${catalog.remotionVersion}`,
    "tags:",
    "  - remotion",
    "  - video-components",
    "  - motion-design",
    "  - mission-control",
    "ingestion_status: ready",
    "---",
    "",
    "# Remotion Component Atlas",
    "",
    catalog.description,
    "",
    "## Entry points",
    "",
    "- Interactive catalog: [open Remotion tab](/remotion)",
    "- Structured data: [remotion-catalog.json](/remotion-catalog.json)",
    "- Health: [remotion-health.json](/remotion-health.json)",
    "- Framework router: [llms.txt](/llms.txt)",
    "",
    "> Remotion uses a custom license and some community repositories have no detected license. Recheck the linked source before production reuse.",
    "",
  ];

  for (const collection of catalog.collections) {
    const items = catalog.items.filter((item) => item.collection === collection.id);
    lines.push(`## ${collection.title}`, "", `${items.length} records`, "");
    for (const item of items) {
      lines.push(`### ${item.title}`, "", item.description, "");
      lines.push(`- ID: \`${item.id}\``);
      lines.push(`- Kind: \`${item.kind}\``);
      if (item.package) lines.push(`- Package: \`${item.package}\``);
      if (item.stars) lines.push(`- GitHub stars at research date: ${item.stars}`);
      if (item.lastPush) lines.push(`- Last push observed: ${item.lastPush}`);
      if (item.popularitySignal) lines.push(`- Adoption signal: ${item.popularitySignal}`);
      if (item.importHint) lines.push(`- Import: \`${item.importHint}\``);
      if (item.installCommand) lines.push(`- Install: \`${item.installCommand}\``);
      lines.push(`- License signal: ${item.licenseSignal}`);
      if (item.previewUrl) lines.push(`- Preview: [open still](/${item.previewUrl})`);
      if (item.motionUrl) lines.push(`- Motion: [play clip](/${item.motionUrl})`);
      if (item.docsUrl) lines.push(`- Documentation: [official docs](${item.docsUrl})`);
      if (item.sourceUrl) lines.push(`- Source: [GitHub](${item.sourceUrl})`);
      if (item.reusePrompt) lines.push(`- Reuse prompt: ${item.reusePrompt}`);
      lines.push("");
    }
  }
  return `${lines.join("\n").trimEnd()}\n`;
}

export function remotionLlmsSection(catalog) {
  return `## Remotion Component Atlas

- [Interactive Remotion catalog](/remotion): Search and visually inspect official components, effects, transitions, shapes, templates and community sources.
- [Remotion structured catalog](/remotion-catalog.json): Preferred source for Mission Control and programmatic ingestion; ${catalog.stats.items} stable records.
- [Remotion Obsidian document](/remotion-catalog.md): Markdown with YAML frontmatter, install hints, license signals and media links.
- [Remotion health manifest](/remotion-health.json): Snapshot commit, package version and verified counts.
`;
}
