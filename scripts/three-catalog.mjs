import fs from "node:fs";
import path from "node:path";

const specimenSeed = [
  ["box","Box","Geometry","BoxGeometry","A bevel-like rotating product block with crisp shadows."],
  ["sphere","Sphere","Geometry","SphereGeometry","A polished sphere for testing light, roughness and reflections."],
  ["torus","Torus","Geometry","TorusGeometry","A looping ring with a slow two-axis tumble."],
  ["torus-knot","Torus Knot","Geometry","TorusKnotGeometry","A dense curved surface that reveals material response."],
  ["icosahedron","Icosahedron","Geometry","IcosahedronGeometry","A faceted twenty-face form with flat-shaded rotation."],
  ["dodecahedron","Dodecahedron","Geometry","DodecahedronGeometry","A twelve-face solid with a soft metallic finish."],
  ["capsule","Capsule","Geometry","CapsuleGeometry","A character-controller-friendly capsule bouncing in place."],
  ["cone","Cone","Geometry","ConeGeometry","A tapered primitive orbiting its own shadow."],
  ["cylinder","Cylinder","Geometry","CylinderGeometry","A studio-lit cylinder with opposing axial motion."],
  ["lathe","Lathe Vessel","Geometry","LatheGeometry","A profile revolved into an animated vessel."],
  ["extrude","Extruded Mark","Geometry","ExtrudeGeometry","A custom 2D mark given depth, bevel and rotation."],
  ["tube","Tube Curve","Geometry","TubeGeometry","A tube swept along a looping Catmull–Rom curve."],
  ["instances","Instanced Field","Systems","InstancedMesh","One draw call animating a field of many cubes."],
  ["particles","Particle Bloom","Particles","Points","A deterministic point cloud breathing around a sphere."],
  ["lattice","Wire Lattice","Materials","WireframeGeometry","A nested line lattice demonstrating wireframe structure."],
  ["wave","Wave Surface","Animation","BufferGeometry","A vertex-displaced plane updated every frame."],
  ["helix","Helix Line","Lines","Line","A glowing double helix built from generated points."],
  ["mobius","Möbius Strip","Geometry","BufferGeometry","A custom one-sided parametric ribbon."],
  ["glass","Physical Glass","Materials","MeshPhysicalMaterial","Transmission, thickness and clearcoat in a lit studio."],
  ["toon","Toon Cluster","Materials","MeshToonMaterial","Graphic shading across a playful primitive cluster."],
  ["galaxy","Point Galaxy","Particles","PointsMaterial","A seeded spiral galaxy with additive point color."],
  ["orbits","Orbit System","Animation","Group","A nested group showing parent-child orbital motion."],
  ["rings","Kinetic Rings","Animation","TorusGeometry","Interlocking rings driven by independent rotation phases."],
  ["polyhedra","Polyhedra Stack","Composition","Group","A composed stack of reusable primitive meshes."],
  ["cottage","Low-poly Cottage","Buildings","Group","A reusable house assembled from walls, roof, door, windows and chimney."],
  ["pine-tree","Pine Tree","Nature","Group","A game-ready evergreen made from a trunk and layered foliage cones."],
  ["forest","Forest Cluster","Nature","InstancedMesh","A compact grove demonstrating varied reusable tree silhouettes."],
  ["village","Village Block","Buildings","Group","A small settlement of houses, paths, trees and shared props."],
  ["castle","Castle Keep","Buildings","Group","Walls, battlements, towers and a gate composed from primitives."],
  ["watchtower","Watchtower","Buildings","Group","A raised wooden lookout with supports, platform and pitched roof."],
  ["bridge","Stone Bridge","Buildings","Group","A modular crossing with deck, parapets, piers and approach stones."],
  ["terrain","Terrain Island","Nature","Group","A low-poly island tile with slopes, water, rocks and trees."],
  ["rocks","Rock Formation","Nature","Group","A varied cluster of faceted stones for terrain dressing."],
  ["crate","Wooden Crate","Props","Group","A readable game prop built from a box, edge braces and stamped face."],
  ["barrel","Barrel","Props","Group","A curved storage prop with wooden staves and metal bands."],
  ["sword-shield","Sword & Shield","Props","Group","A paired fantasy equipment display with simple metallic materials."],
  ["treasure","Treasure Chest","Props","Group","An opening loot chest with metal bands and glowing coins."],
  ["coin","Coin Pickup","Props","CylinderGeometry","A spinning collectible with a pulsing ground marker."],
  ["car","Low-poly Car","Vehicles","Group","A compact vehicle with body, cabin, bumpers and rotating wheels."],
  ["robot","Robot Character","Characters","Group","A friendly articulated character assembled from skinned-game-style volumes."],
  ["furniture","Furniture Set","Props","Group","A readable table, seating and sofa grouping for interior asset packs."],
  ["restaurant","Restaurant Set","Props","Group","A counter, dining table, plate, food and cookware for restaurant libraries."],
  ["city","City Block","Buildings","Group","A street block with roads, varied buildings, lamps and traffic scale cues."],
  ["factory","Factory Floor","Buildings","Group","Industrial machinery, conveyor rollers, pipes and warehouse equipment."],
  ["cave","Modular Cave","Nature","Group","A rocky tunnel arch with crystals and underground floor dressing."],
  ["pet","Cube Pet","Characters","Group","A compact animated cube-style dog with ears, muzzle, tail and walking legs."],
  ["animal","Animated Animal","Characters","Group","A low-poly quadruped silhouette with a readable walking cycle."],
  ["spacecraft","Spacecraft","Vehicles","Group","A low-poly ship with cockpit, fuselage, wings, engines and flight motion."],
  ["sci-fi-props","Sci-Fi Props","Props","Group","A futuristic screen, energy crate, robot unit and weapon-like equipment set."],
  ["space-station","Space Station Module","Buildings","Group","A modular corridor/station cluster with airlocks, windows and antennae."],
  ["icon-grid","3D Icon Grid","Props","Group","A floating set of product-style symbols for UI, explainers and dashboards."],
  ["spatial-ui","Spatial UI","Systems","Group","Layered panels, controls and cursor feedback arranged in 3D space."],
  ["physics-stack","Physics Stack","Systems","Group","A collision-test stack with bouncing bodies and a ground contact marker."],
  ["asset-pipeline","Asset Pipeline","Systems","Group","Source, optimization and runtime stages shown as a directional 3D pipeline."],
  ["component-scene","Component Scene","Systems","Group","Nested reusable scene components that communicate framework composition."],
  ["render-test","Render Test","Materials","MeshPhysicalMaterial","A controlled material-and-light test for renderers, shaders and post effects."],
];

export function loadThreeResearch(root) {
  return JSON.parse(fs.readFileSync(path.join(root, "research", "three-sources.json"), "utf8"));
}

export function buildThreeBrowserData(source) {
  const specimens = specimenSeed.map(([id, title, category, api, description], index) => ({
    id: `three:specimen:${id}`,
    key: id,
    title,
    category,
    api,
    description,
    docsUrl: `https://threejs.org/docs/#api/en/${api === "BufferGeometry" ? `core/${api}` : api === "Points" || api === "Line" || api === "Group" || api === "InstancedMesh" ? `objects/${api}` : api === "MeshPhysicalMaterial" || api === "MeshToonMaterial" || api === "PointsMaterial" ? `materials/${api}` : `geometries/${api}`}`,
    recipe: `import * as THREE from "three";\n// Create ${api}, add it to your scene, then animate it from requestAnimationFrame().`,
    reusePrompt: `Build an original interactive Three.js scene for [SUBJECT] using the ${title} specimen as a technical starting point. Add OrbitControls, responsive sizing, restrained lighting, a pause control, reduced-motion support, and dispose generated GPU resources when the scene is removed.`,
    index: index + 1,
  }));
  return {
    schemaVersion: source.schemaVersion,
    generatedAt: source.generatedAt,
    version: source.version,
    officialCommit: source.officialCommit,
    officialRepository: source.officialRepository,
    officialDocs: source.officialDocs,
    specimens,
    codeLibraries: source.codeLibraries.map((item, index) => ({
      ...item,
      id: `three:library:${item.repo.toLowerCase().replaceAll("/", ":")}`,
      kind: "code-library",
      reusePrompt: `Evaluate ${item.name} for a Three.js project that needs [FEATURE]. Start from its official documentation, install it with “${item.install}”, create one isolated proof of concept, record bundle and rendering costs, and verify the current ${item.license} licence signal before production reuse.`,
      index: index + 1,
    })),
    assetLibraries: source.assetLibraries.map((item, index) => ({
      ...item,
      id: `three:assets:${item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`,
      kind: "asset-library",
      reusePrompt: `Find a ${item.category.toLowerCase()} asset on ${item.name} for [SCENE]. Confirm the individual asset’s current licence (${item.license}), download the smallest suitable format, optimize it for web delivery, preserve attribution metadata when required, and load it with the appropriate Three.js loader.`,
      index: index + 1,
    })),
  };
}

export function buildThreeIngestionCatalog(data) {
  const items = [
    ...data.specimens.map((item) => ({...item, framework:"three", kind:"interactive-specimen", licenseSignal:"Three.js MIT; specimen code original to this atlas"})),
    ...data.codeLibraries.map((item) => ({...item, framework:"three", licenseSignal:item.license, sourceUrl:item.url, installCommand:item.install})),
    ...data.assetLibraries.map((item) => ({...item, framework:"three", licenseSignal:item.license, sourceUrl:item.url})),
  ];
  return {
    schemaVersion: data.schemaVersion,
    title: "Three.js Interactive Asset Atlas",
    description: "Interactive procedural Three.js specimens plus researched free code, model, texture and HDRI libraries.",
    generatedAt: data.generatedAt,
    threeVersion: data.version,
    officialCommit: data.officialCommit,
    sourceRepository: data.officialRepository,
    ingestion: {
      preferredDocument: "/three-catalog.md",
      structuredData: "/three-catalog.json",
      llmIndex: "/llms.txt",
      health: "/three-health.json",
      apiAliases: ["/api/three/catalog", "/api/three/health", "/three/obsidian"],
    },
    stats: {items:items.length, specimens:data.specimens.length, codeLibraries:data.codeLibraries.length, assetLibraries:data.assetLibraries.length},
    collections: [
      {id:"interactive-specimens", title:"Interactive procedural specimens", license:"MIT-compatible original examples"},
      {id:"code-libraries", title:"Free and open-source code libraries", license:"Varies by repository"},
      {id:"asset-libraries", title:"Free model, texture and HDRI sources", license:"CC0 or varies per asset"},
    ],
    items,
  };
}

export function threeMarkdown(catalog) {
  const lines = [
    "---", "title: Three.js Interactive Asset Atlas", "type: asset-catalog", `generated: ${catalog.generatedAt}`,
    `three_version: ${catalog.threeVersion}`, "tags:", "  - threejs", "  - webgl", "  - 3d-assets", "  - mission-control", "ingestion_status: ready", "---", "",
    "# Three.js Interactive Asset Atlas", "", catalog.description, "",
    "## Ingestion entry points", "", "- Interactive atlas: [open /three](/three)", "- Structured data: [three-catalog.json](/three-catalog.json)", "- Health: [three-health.json](/three-health.json)", "",
    "## Snapshot", "", `- ${catalog.stats.specimens} interactive procedural specimens`, `- ${catalog.stats.codeLibraries} researched code libraries`, `- ${catalog.stats.assetLibraries} free asset sources`, "",
    "> Publicly downloadable does not mean freely redistributable. Preserve each record's licence signal and recheck the linked source before use.", "",
  ];
  for (const item of catalog.items) {
    lines.push(`## ${item.title || item.name}`, "", item.description, "", `- ID: \`${item.id}\``, `- Kind: \`${item.kind}\``, `- Licence signal: ${item.licenseSignal}`);
    if (item.category) lines.push(`- Category: ${item.category}`);
    if (item.stars) lines.push(`- GitHub stars at research date: ${item.stars}`);
    if (item.lastPush) lines.push(`- Last push observed: ${item.lastPush}`);
    if (item.popularitySignal) lines.push(`- Adoption signal: ${item.popularitySignal}`);
    if (item.api) lines.push(`- Three.js API: \`${item.api}\``);
    if (item.installCommand) lines.push(`- Setup: \`${item.installCommand}\``);
    if (item.docsUrl) lines.push(`- Documentation: [open docs](${item.docsUrl})`);
    if (item.sourceUrl) lines.push(`- Source: [open source](${item.sourceUrl})`);
    if (item.reusePrompt) lines.push(`- Reuse prompt: ${item.reusePrompt}`);
    lines.push("");
  }
  return `${lines.join("\n")}\n`;
}

export function threeLlmsSection(catalog) {
  return `\n# Three.js Interactive Asset Atlas\n\n- [Interactive Three.js atlas](/three): Orbit, zoom, pan and inspect ${catalog.stats.specimens} live specimens.\n- [Three.js structured catalog](/three-catalog.json): ${catalog.stats.items} records for agents and databases.\n- [Three.js Obsidian document](/three-catalog.md): Markdown with source links, setup commands, prompts and licence signals.\n- [Three.js health](/three-health.json): Version and count manifest.\n`;
}
