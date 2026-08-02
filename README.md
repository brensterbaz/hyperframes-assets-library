# HyperFrames Asset Atlas

**Live atlas:** [hyperframes-assets-library.vercel.app](https://hyperframes-assets-library.vercel.app)

Open `index.html` for the visual document. It is designed to work from the filesystem and caches its preview imagery and sample audio locally.

The directory is also a production-ready Vercel project. See [DEPLOY.md](DEPLOY.md) for deployment settings and the Hermes, Obsidian and Mission Control ingestion endpoints.

## Scope

- Complete official HyperFrames registry at commit `74fadf69c464c0e0658bd7a6b740986fc3aceba8` (2 August 2026 research snapshot): 113 blocks, 25 components and 8 supported starter examples.
- Hover-play motion for all 113 official blocks and all 24 animated official components, using locally cached and compressed official catalog renders. `texture-mask-text` is correctly presented as a static styling component.
- Motion previews for all 57 prompt-bank recipes and all 31 educational templates, with explicit play controls for touch and keyboard users.
- 245 interactive motion previews in total, plus the existing 19 playable sound effects.
- All 19 sound effects bundled with the official `media-use` skill.
- Curated community research: 20 HyperFrames Motion Library templates, 31 V4 Hyperslides education templates, 57 Xiaolan prompt recipes, 90 YUV.AI effect IDs, plus production-project sources.

The official catalog is complete for the pinned commit. The community section is deliberately curated rather than claiming to enumerate every public GitHub repository.

## Rebuild

`build-catalog.mjs` reads research checkouts, produces `data.js`, caches thumbnails, copies sample audio/video and generates poster frames. Set `HF_RESEARCH_SOURCE_ROOT` if the research checkout is not at the default temporary path.

```bash
HF_RESEARCH_SOURCE_ROOT=/path/to/research-sources node build-catalog.mjs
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

License guidance in the document is a research note, not legal advice. Recheck the source repository before reuse.
