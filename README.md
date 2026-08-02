# Video Asset Atlas

**Live atlas:** [HyperFrames](https://hyperframes-assets-library.vercel.app) · [Remotion](https://hyperframes-assets-library.vercel.app/remotion) · [Three.js](https://hyperframes-assets-library.vercel.app/three)

This project is a visual, searchable reference for reusable video and 3D components. The HyperFrames, Remotion and Three.js catalogs share one deployable site and switch through the framework tabs in the header. Preview imagery, motion clips, sample audio and the Three.js runtime are cached locally.

The directory is also a production-ready Vercel project. See [DEPLOY.md](DEPLOY.md) for deployment settings and the Hermes, Obsidian and Mission Control ingestion endpoints.

## HyperFrames scope

- Complete official HyperFrames registry at commit `74fadf69c464c0e0658bd7a6b740986fc3aceba8` (2 August 2026 catalog snapshot): 113 blocks, 25 components and 8 supported starter examples. The eight examples also include locally cached official rendered demos.
- Hover-play motion for all 113 official blocks and all 24 animated official components, using locally cached and compressed official catalog renders. `texture-mask-text` is correctly presented as a static styling component.
- Motion previews for all 57 prompt-bank recipes and all 31 educational templates, with explicit play controls for touch and keyboard users.
- 253 interactive motion previews in total, plus the existing 19 playable sound effects.
- All 19 sound effects bundled with the official `media-use` skill.
- Curated community research: 20 HyperFrames Motion Library templates, 31 V4 Hyperslides education templates, 57 Xiaolan prompt recipes, 90 YUV.AI effect IDs, 28 production projects, and 20 verified ecosystem sources.
- Visible community component libraries appear first; the 12-source ecosystem ledger and 28 finished-project references follow them as research material.
- Copyable reuse prompts are supplied for every starter, community entry, production reference, YUV effect ID, and ecosystem source.

The official catalog is complete for the pinned commit. The community section is deliberately curated rather than claiming to enumerate every public GitHub repository.

## Remotion scope

- Official Remotion snapshot pinned to commit `1201aa5524b30a42d82aebcbf92a682b0522144a` (2 August 2026), package version `4.0.504`.
- 125 official visual records: 62 canvas effects, 19 transitions, 11 shapes, 7 rough annotations, and 26 core, media, and integration utilities.
- 22 official starter templates with distinct representative output demos tailored to each starter, plus 32 playable official `@remotion/sfx` constants.
- 11 cached official transition videos, 62 cached official effect stills with inspection motion, and deterministic animated diagrams for components without an official motion preview.
- 21 researched community libraries, including Remocn, Remotion UI, JSON Render, Claude Code Video Toolkit, Paper Collage Video, Locomotion, and Marketing Studio.
- Every starter and community library includes a copyable scaffold/setup command and a tailored reuse prompt.
- Sound cards stream the exact URLs exported by `@remotion/sfx`, provide explicit play/stop controls, and stop the previous effect when a new one begins.

The browser contains 200 Remotion records in total. Research methodology, license signals, and source pins are documented in [`research/remotion-method.md`](research/remotion-method.md).

## Three.js scope

- Three.js `0.185.1` is pinned and vendored into the static build with the official `OrbitControls` addon.
- 40 live procedural WebGL specimens cover geometry, materials, particles, lines, instancing, groups, vertex animation and game-world objects.
- Every specimen supports drag-to-orbit, wheel zoom, right-drag pan, camera reset, pause, wireframe and light-level controls.
- 52 researched free code libraries cover React, Vue, Svelte, XR, animation, physics, shaders, geometry, glTF pipelines, avatars, splats and game architecture.
- 41 game-asset, model, material, texture and HDRI sources are cataloged separately, with CC0 and per-asset licence signals kept explicit.
- All 133 records include stable ingestion IDs and reusable prompts; code libraries also include copyable setup commands.

The specimens use generated geometry instead of redistributing third-party model files. See [`research/three-sources.json`](research/three-sources.json) for the source and licence ledger.

GitHub stars, last-push dates, ratings and release dates are captured as dated discovery signals to help identify modern and well-liked sources. They are not permanent quality guarantees; recheck the linked source and licence before production use.

## Rebuild

`build-catalog.mjs` reads research checkouts, produces `data.js`, caches thumbnails, copies sample audio/video and generates poster frames. Set `HF_RESEARCH_SOURCE_ROOT` if the research checkout is not at the default temporary path.

```bash
HF_RESEARCH_SOURCE_ROOT=/path/to/research-sources node build-catalog.mjs
```

The normal site build regenerates both framework catalogs and validates every local media reference:

```bash
npm run build
```

## Primary sources

- [Official HyperFrames repository](https://github.com/heygen-com/hyperframes)
- [Official registry](https://github.com/heygen-com/hyperframes/tree/main/registry)
- [HyperFrames Motion Library](https://github.com/nutllwhy/hyperframes-motion-library)
- [Hyperslides HyperFrames Educational Catalog](https://github.com/dgcruzing/hyperslides-hyperframes-educational-catalog)
- [Xiaolan Motion Prompt Bank](https://github.com/cindyxu1030/xiaolan-prompt-bank)
- [YUV.AI Effects Catalog](https://github.com/hoodini/effects-yuv-ai)
- [HyperFrames Launches](https://github.com/heygen-com/hyperframes-launches)
- [HyperFrames Student Kit](https://github.com/nateherkai/hyperframes-student-kit)
- [Official Remotion repository](https://github.com/remotion-dev/remotion)
- [Official Remotion API reference](https://www.remotion.dev/docs/api)
- [Official Remotion templates](https://www.remotion.dev/templates)
- [Remocn registry](https://github.com/Remocn/remocn)
- [React Video Editor Remotion templates](https://github.com/reactvideoeditor/remotion-templates)
- [Remotion Bits](https://github.com/av/remotion-bits)
- [Remotion Animated](https://github.com/stefanwittwer/remotion-animated)
- [Video Shotcraft](https://github.com/Vincentwei1021/video-shotcraft)
- [Official Three.js repository](https://github.com/mrdoob/three.js)
- [Three.js documentation](https://threejs.org/docs/)
- [React Three Fiber](https://github.com/pmndrs/react-three-fiber)
- [Poly Haven](https://polyhaven.com/)
- [ambientCG](https://ambientcg.com/)

License guidance in the document is a research note, not legal advice. Recheck the source repository before reuse.
