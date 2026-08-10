const RATIOS = ["16:9", "4:5", "1:1", "9:16"];

export const BROLL_FAMILIES = [
  { id: "product", number: "01", title: "Product presence", short: "Product", color: "#ff6239", description: "Objects, packaging and feature details that make an offer feel tangible." },
  { id: "process", number: "02", title: "Process & proof", short: "Process", color: "#c9ff35", description: "Visible work, systems and transformations that turn claims into evidence." },
  { id: "people", number: "03", title: "People & culture", short: "People", color: "#7b8cff", description: "Human-scale gestures and collaboration without identifiable faces or releases." },
  { id: "place", number: "04", title: "Place & atmosphere", short: "Place", color: "#f6c75b", description: "Establishing shots that give a story a world, pace and sense of occasion." },
  { id: "texture", number: "05", title: "Brand texture", short: "Texture", color: "#fa8fc9", description: "Abstract, highly reusable motion for hooks, transitions and breathing room." },
];

const rawShots = [
  ["product", "pedestal-orbit", "Pedestal orbit", "A hero object turns on a low plinth while a soft key light travels across its surface.", "slow 20-degree camera orbit with an opposing product turn", "hook", 6, "launch, premium, hero"],
  ["product", "macro-sweep", "Macro material sweep", "A grazing macro move reveals texture, edge detail and one controlled specular highlight.", "left-to-right macro slider with shallow depth-of-field", "detail", 5, "craft, material, quality"],
  ["product", "unbox-reveal", "Unbox reveal", "A lid rises, tissue separates and the product settles into a clean reveal composition.", "locked overhead camera with a measured vertical reveal", "hook", 6, "commerce, reveal, packaging"],
  ["product", "color-lineup", "Colourway lineup", "Three product variants slide into a balanced row, pause, then exchange positions.", "orthographic lateral slide with staggered object motion", "proof", 5, "range, variants, collection"],
  ["product", "use-gesture", "Use gesture", "A neutral hand silhouette performs one clear product interaction without showing a face.", "tight three-quarter view with one deliberate hand action", "proof", 5, "demo, human, utility"],
  ["product", "parts-flatlay", "Parts flat-lay", "Components arrange into an ordered overhead system before resolving into the complete object.", "top-down locked frame with radial part assembly", "detail", 6, "ingredients, engineering, system"],
  ["product", "reflection-pass", "Reflection pass", "A mirror plane glides beneath the object and briefly doubles its silhouette.", "low-angle push-in with animated reflective surface", "bridge", 4, "luxury, transition, polish"],
  ["product", "shadow-study", "Graphic shadow study", "A hard geometric shadow crosses a centered object and redraws its outline.", "static camera with a single moving hard light", "bridge", 5, "editorial, graphic, minimal"],
  ["product", "pack-turn", "Pack turn", "A blank package rotates through front, spine and back, leaving clear label-safe faces.", "controlled turntable rotation with a fixed camera", "proof", 6, "packaging, retail, identity"],
  ["product", "before-after", "Before / after object", "A material or finish changes across the same locked object using a clean travelling split.", "locked comparison frame with a vertical transformation wipe", "proof", 5, "transformation, comparison, result"],

  ["process", "sketch-build", "Sketch to build", "Loose construction lines sharpen into a finished form as guides retract from the frame.", "locked drafting-table view with progressive line resolution", "proof", 6, "design, concept, making"],
  ["process", "cursor-flow", "Cursor flow", "A cursor moves through three generic interface steps and lands on a clear completion state.", "screen-space pan following one cursor path", "proof", 5, "software, workflow, product"],
  ["process", "dashboard-pulse", "Dashboard pulse", "Neutral charts populate in sequence and one key signal expands without readable data.", "subtle parallax push across a modular dashboard", "proof", 6, "analytics, growth, signal"],
  ["process", "upload-complete", "Upload complete", "A file tile travels through a progress channel and resolves into a confirmed asset.", "side-on process view with a smooth progress follow", "bridge", 5, "delivery, cloud, speed"],
  ["process", "cards-sort", "Cards self-sort", "Scattered content cards cluster, rank and lock into a clear operating system.", "top-down view with spring-damped card choreography", "proof", 5, "organisation, planning, clarity"],
  ["process", "route-trace", "Route trace", "A luminous path connects four nodes while the camera tracks the signal forward.", "low aerial track following a growing route line", "bridge", 6, "network, logistics, journey"],
  ["process", "scan-confirm", "Scan and confirm", "A scanning beam reads a neutral object and returns a crisp confirmation pulse.", "locked inspection frame with vertical scan movement", "proof", 4, "verification, inventory, trust"],
  ["process", "terminal-deploy", "Build to deploy", "Abstract code lines compile into blocks and travel into a glowing deployment cube.", "slow forward drift through a stylised terminal space", "proof", 6, "developer, automation, launch"],
  ["process", "review-stamp", "Review pass", "Comment markers resolve one by one before a final approval ring closes around the work.", "overhead document view with sequential focus pulls", "close", 5, "approval, quality, team"],
  ["process", "timeline-scrub", "Timeline scrub", "A playhead moves through layered clips, exposing trims, transitions and a clean final sequence.", "lateral tracking move synchronized to the playhead", "bridge", 6, "editing, production, sequence"],

  ["people", "hands-type", "Hands at work", "Anonymous hands move between keyboard, trackpad and notebook in one practiced rhythm.", "overhead desk frame with gentle handheld drift", "bridge", 6, "focus, creator, work"],
  ["people", "notebook-mark", "Notebook mark", "A hand underlines a blank graphic heading and circles one simple diagram.", "tight overhead move with a short rack focus", "detail", 5, "thinking, strategy, insight"],
  ["people", "desk-reset", "Desk reset", "A cluttered working surface clears into an intentional branded arrangement.", "top-down locked shot with match-cut object removal", "bridge", 5, "reset, organisation, lifestyle"],
  ["people", "phone-scroll", "Thumb scroll", "A hand scrolls a generic social feed and pauses on one bold image placeholder.", "close handheld phone view with restrained parallax", "proof", 5, "mobile, social, audience"],
  ["people", "over-shoulder", "Over-shoulder review", "A faceless figure reviews a changing design board in a quiet studio setting.", "slow shoulder-height push toward the screen", "bridge", 6, "review, creative, studio"],
  ["people", "walk-in", "Walk into frame", "A cropped figure enters, places one object in the safe zone and exits on the same path.", "locked waist-down composition with lateral blocking", "hook", 5, "arrival, reveal, character"],
  ["people", "table-sync", "Table sync", "Three pairs of hands exchange cards and align them into one shared direction.", "top-down meeting table with clockwise gesture rhythm", "proof", 6, "team, alignment, workshop"],
  ["people", "object-handoff", "Object handoff", "One anonymous hand passes a product to another across the centre of frame.", "side-profile close-up with a centered exchange", "bridge", 4, "service, trust, exchange"],
  ["people", "craft-detail", "Craft detail", "Hands fold, press and finish a material with a single precise repeatable action.", "macro three-quarter angle with subtle breathing movement", "detail", 6, "maker, care, process"],
  ["people", "small-win", "Small win", "Hands complete a restrained celebratory gesture around a finished piece of work.", "medium overhead frame with a gentle pull-back", "close", 5, "success, culture, momentum"],

  ["place", "city-dawn", "City at first light", "Layered building silhouettes brighten from blue hour into a warm, brand-coloured dawn.", "slow elevated push through atmospheric city layers", "hook", 6, "city, opening, ambition"],
  ["place", "studio-light", "Studio lights on", "A dark empty studio wakes as practical lights and a central sweep switch on in sequence.", "wide locked stage with sequential light cues", "hook", 5, "production, reveal, backstage"],
  ["place", "office-entry", "Threshold arrival", "Glass doors part onto an abstract workspace while reflections move across the floor.", "steady forward dolly through a centered entrance", "bridge", 6, "office, arrival, business"],
  ["place", "window-reflection", "Window reflection", "Soft exterior shapes drift across glass while one interior object remains in focus.", "slow lateral slider with layered reflection parallax", "detail", 5, "calm, premium, interior"],
  ["place", "commute-lines", "Commute lines", "Graphic transit lines and passing lights create a brisk sense of purposeful movement.", "forward-facing travel shot with lateral light streaks", "bridge", 5, "travel, momentum, urban"],
  ["place", "nature-breathe", "Nature breath", "Stylised leaves and long grass move in alternating waves around a clear central opening.", "low static nature frame with controlled wind pulses", "bridge", 6, "wellness, sustainability, pause"],
  ["place", "architecture-pan", "Architectural pan", "Strong columns pass the foreground and reveal a graphic courtyard beyond.", "measured lateral pan using foreground occlusion", "hook", 6, "architecture, scale, design"],
  ["place", "neon-night", "Neon night", "Reflected colour bars travel over a dark street plane with no visible signs or logos.", "low street glide with wet-surface reflections", "bridge", 5, "night, culture, energy"],
  ["place", "warehouse-depth", "Warehouse depth", "Rows of anonymous forms recede into a lit vanishing point as one signal travels forward.", "central dolly down a symmetrical industrial aisle", "proof", 6, "scale, logistics, operations"],
  ["place", "desk-morning", "Morning desk", "A shaft of light crosses a prepared workspace and wakes one small indicator.", "quiet locked frame with a slow natural light pass", "close", 5, "routine, calm, beginning"],

  ["texture", "gradient-veil", "Gradient veil", "Translucent colour fields fold through one another without hiding the central title zone.", "slow opposing gradient drifts with soft edge distortion", "hook", 5, "colour, backdrop, identity"],
  ["texture", "chromatic-glass", "Chromatic glass", "Prismatic glass panes slide past camera and briefly split the scene into brand colours.", "macro lateral move through layered refractive planes", "bridge", 6, "glass, premium, transition"],
  ["texture", "ink-bloom", "Ink bloom", "Two controlled ink clouds expand, meet and clear around a protected central window.", "locked macro fluid study with symmetrical diffusion", "hook", 6, "organic, reveal, art"],
  ["texture", "paper-fold", "Paper fold", "A sheet folds into three planes, catches changing light and returns to a flat frame.", "orthographic fold choreography with a fixed camera", "bridge", 5, "paper, editorial, tactile"],
  ["texture", "light-leak", "Light leak", "A warm flare sweeps the edge of frame and exposes a cooler second colour behind it.", "static frame with an edge-led optical light pass", "bridge", 4, "film, warmth, transition"],
  ["texture", "liquid-metal", "Liquid metal", "A reflective blob stretches into a ring and collapses into one polished brand token.", "slow macro orbit around a morphing metallic form", "hook", 6, "future, luxury, object"],
  ["texture", "grain-field", "Living grain", "Fine monochrome grain gathers into waves that reveal depth without becoming noisy.", "locked frame with low-frequency directional grain motion", "detail", 5, "film, background, subtle"],
  ["texture", "shadow-blinds", "Moving blinds", "Parallel shadows travel across a neutral surface and open a calm copy-safe interval.", "static graphic plane with diagonal shadow translation", "bridge", 5, "editorial, light, minimal"],
  ["texture", "particle-drift", "Particle drift", "Sparse particles follow curved paths, cluster briefly and disperse past the safe zone.", "deep parallax field with a gentle forward camera drift", "close", 6, "technology, atmosphere, outro"],
  ["texture", "fabric-wave", "Fabric wave", "A matte fabric surface carries one slow wave that rolls brand colour through the highlights.", "macro surface track synchronized to a single cloth wave", "close", 6, "fashion, softness, premium"],
];

function makeShot([family, visual, title, description, camera, role, durationSeconds, tagString], index) {
  const familyMeta = BROLL_FAMILIES.find((entry) => entry.id === family);
  const tags = tagString.split(", ");
  const subject = family === "texture" ? "abstract material motion" : family === "place" ? "an original, unbranded environment" : family === "people" ? "anonymous, release-safe human gestures" : family === "process" ? "a generic, unbranded workflow" : "an unbranded hero object";
  const generationPrompt = `Create an original ${durationSeconds}-second cinematic B-roll clip of ${subject}: ${description} Use ${camera}. Premium contemporary art direction, restrained ${familyMeta.color} accent with a complementary secondary colour, tactile lighting, clean composition, realistic material response, no readable text, no logos, no trademarks, no identifiable faces, no watermarks. Keep the primary action inside the central 40% crop-safe zone so the same master can be reframed to 16:9, 4:5, 1:1 and 9:16. One continuous shot, muted, first and final frames visually compatible for a seamless loop, 4K master, 30fps.`;
  const hyperframesPrompt = `Build a HyperFrames B-roll scene named “${title}” for [BRAND / CAMPAIGN]. The shot is ${durationSeconds} seconds: ${description} Recreate the motion as ${camera}; use [PRIMARY] and [SECONDARY] only as restrained accents. Keep it text-free, centered and crop-safe for 16:9, 4:5, 1:1 and 9:16. Register a paused, deterministic timeline on window.__timelines, give every visible timed element class="clip" plus data-start, data-duration and data-track-index, and run npm run check before previewing.`;
  return {
    id: `broll:${family}:${visual}`,
    index: index + 1,
    family,
    familyTitle: familyMeta.title,
    visual,
    title,
    description,
    camera,
    role,
    durationSeconds,
    tags,
    ratios: [...RATIOS],
    audio: "muted",
    loop: true,
    releaseRisk: family === "people" ? "Low when gestures remain anonymous; obtain releases if replaced with identifiable talent." : "Low when generated or filmed without third-party marks, artwork or private-property restrictions.",
    generationPrompt,
    hyperframesPrompt,
  };
}

export const BROLL_SHOTS = rawShots.map(makeShot);

export const BROLL_SOURCES = [
  { id: "adobe-b-roll", title: "Adobe · What is B-roll?", kind: "Editorial guidance", url: "https://www.adobe.com/creativecloud/video/discover/b-roll.html", note: "Use B-roll to establish context, bridge edits and add meaning; plan it with a shot list." },
  { id: "instagram-reels", title: "Instagram · Reel requirements", kind: "Platform specification", url: "https://www.facebook.com/help/1038071743007909", note: "Reels accept 1.91:1 through 9:16 and require at least 720p and 30fps." },
  { id: "tiktok-safe-zone", title: "TikTok · TopView specifications", kind: "Platform specification", url: "https://ads.tiktok.com/help/article/tiktok-reservation-topview?lang=en", note: "Keep key information inside a safe zone and preview around interface overlays." },
  { id: "pexels-license", title: "Pexels licence", kind: "Optional stock reference", url: "https://www.pexels.com/legal-pages/license/", note: "Commercial edits are allowed, but unaltered redistribution and implied endorsement are prohibited." },
  { id: "pixabay-license", title: "Pixabay licence summary", kind: "Optional stock reference", url: "https://pixabay.com/service/license-summary/", note: "Check trademarks, people, property and other third-party rights before commercial use." },
  { id: "mixkit-license", title: "Mixkit licences", kind: "Optional stock reference", url: "https://mixkit.co/license/", note: "Video clips can carry Free or Restricted terms; verify the licence on the individual item." },
  { id: "coverr-license", title: "Coverr licence", kind: "Optional stock reference", url: "https://coverr.co/license/", note: "Raw redistribution is prohibited and third-party clearances may still be required." },
];

export function buildBrollBrowserData() {
  return {
    generatedAt: "2026-08-05",
    title: "Brand B-Roll System",
    description: "Fifty original, text-free motion studies designed to mix into branded HyperFrames and social-video sequences.",
    families: BROLL_FAMILIES,
    shots: BROLL_SHOTS,
    sources: BROLL_SOURCES,
  };
}

export function buildBrollIngestionCatalog(browser = buildBrollBrowserData()) {
  return {
    schemaVersion: "1.0.0",
    title: browser.title,
    description: browser.description,
    generatedAt: browser.generatedAt,
    sourcePolicy: "Original procedural previews and shot recipes. External stock libraries are references only; no raw third-party footage is redistributed.",
    ingestion: {
      preferredDocument: "/broll-catalog.md",
      structuredData: "/broll-catalog.json",
      llmIndex: "/llms.txt",
      health: "/broll-health.json",
      apiAliases: ["/api/broll/catalog", "/api/broll/health", "/broll/obsidian"],
    },
    stats: {
      items: browser.shots.length,
      families: browser.families.length,
      loopReady: browser.shots.filter((shot) => shot.loop).length,
      cropSafeRatios: RATIOS.length,
      generationPrompts: browser.shots.filter((shot) => shot.generationPrompt).length,
      hyperframesPrompts: browser.shots.filter((shot) => shot.hyperframesPrompt).length,
      researchSources: browser.sources.length,
    },
    families: browser.families,
    items: browser.shots,
    sources: browser.sources,
  };
}

export function brollMarkdown(catalog) {
  const lines = [
    "---", "title: Brand B-Roll System", "type: b-roll-catalog", `generated: ${catalog.generatedAt}`,
    "tags:", "  - hyperframes", "  - b-roll", "  - brand-video", "  - social-video", "ingestion_status: ready", "---", "",
    "# Brand B-Roll System", "", catalog.description, "",
    "> The animated page previews are original procedural motion studies, not downloadable third-party stock footage. Use the prompts to produce cleared final masters.", "",
    "## Ingestion entry points", "", "- Interactive library: [open the B-roll system](/broll)", "- Structured catalog: [broll-catalog.json](/broll-catalog.json)", "- Health manifest: [broll-health.json](/broll-health.json)", "",
    "## Production contract", "", "- 4–7 second muted masters", "- No readable text, logos, trademarks or identifiable faces", "- Central 40% action zone", "- Crop targets: 16:9, 4:5, 1:1 and 9:16", "- Compatible opening and closing frames for looping", "",
  ];
  for (const family of catalog.families) {
    lines.push(`## ${family.number} · ${family.title}`, "", family.description, "");
    for (const shot of catalog.items.filter((item) => item.family === family.id)) {
      lines.push(`### ${String(shot.index).padStart(2, "0")} · ${shot.title}`, "", shot.description, "", `- ID: \`${shot.id}\``, `- Edit role: \`${shot.role}\``, `- Duration: ${shot.durationSeconds}s`, `- Camera: ${shot.camera}`, `- Ratios: ${shot.ratios.join(", ")}`, `- Generation prompt: ${shot.generationPrompt}`, `- HyperFrames prompt: ${shot.hyperframesPrompt}`, "");
    }
  }
  lines.push("## Research and licensing sources", "");
  for (const source of catalog.sources) lines.push(`- [${source.title}](${source.url}) — ${source.note}`);
  return `${lines.join("\n")}\n`;
}

export function brollLlmsSection(catalog) {
  return `# Brand B-Roll System\n\n> ${catalog.stats.items} original motion studies and production prompts for modular branded video.\n\n- [Interactive B-roll library](/broll)\n- [Structured B-roll catalog](/broll-catalog.json)\n- [Obsidian B-roll document](/broll-catalog.md)\n- [B-roll health manifest](/broll-health.json)\n\nUse each item ID as a stable shot reference. Combine roles in the order hook → detail or proof → bridge → close. External stock links are research references only; verify the individual asset licence and clear people, brands and property.\n`;
}
