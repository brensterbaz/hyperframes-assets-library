# Vercel deployment and ingestion

This directory is a self-contained Vercel project. It has no runtime dependencies, database, environment variables, or server functions.

## Deploy from the CLI

From this directory:

```bash
npm run build
npx vercel --prod
```

The local Vercel project is already linked. `npx vercel build` has been run successfully against the current configuration.

## Deploy through Git

Connect the containing repository to Vercel and use these project settings:

- Root Directory: `research/hyperframes-assets-library`
- Framework Preset: Other
- Build Command: `npm run build`
- Output Directory: `dist`
- Environment variables: none

The same settings are committed in `vercel.json`, so the dashboard normally discovers them automatically.

## Hermes, Obsidian and Mission Control endpoints

Production URL: [hyperframes-assets-library.vercel.app](https://hyperframes-assets-library.vercel.app)

| Consumer | Preferred URL | Format |
| --- | --- | --- |
| Hermes routing | `https://hyperframes-assets-library.vercel.app/llms.txt` | Plain-text index for both frameworks |
| Combined atlas | `https://hyperframes-assets-library.vercel.app/api/atlas` | JSON pointers and summary counts |
| HyperFrames / Mission Control | `https://hyperframes-assets-library.vercel.app/api/catalog` | Structured JSON catalog |
| HyperFrames / Obsidian | `https://hyperframes-assets-library.vercel.app/obsidian` | Markdown with YAML frontmatter |
| HyperFrames / monitoring | `https://hyperframes-assets-library.vercel.app/api/health` | JSON status and counts |
| Remotion / Mission Control | `https://hyperframes-assets-library.vercel.app/api/remotion/catalog` | Structured JSON catalog |
| Remotion / Obsidian | `https://hyperframes-assets-library.vercel.app/remotion/obsidian` | Markdown with YAML frontmatter |
| Remotion / monitoring | `https://hyperframes-assets-library.vercel.app/api/remotion/health` | JSON status and counts |
| Three.js / Mission Control | `https://hyperframes-assets-library.vercel.app/api/three/catalog` | Structured JSON catalog |
| Three.js / Obsidian | `https://hyperframes-assets-library.vercel.app/three/obsidian` | Markdown with YAML frontmatter |
| Three.js / monitoring | `https://hyperframes-assets-library.vercel.app/api/three/health` | JSON status and counts |
| Human review | `https://hyperframes-assets-library.vercel.app/`, `/remotion` and `/three` | Interactive visual atlases |

The machine endpoints allow cross-origin reads. Media paths are relative to the deployment origin. Every record has a stable `id`, `collection`, `kind`, `licenseSignal`, source URL, and any available poster, motion, or audio URL.

## Rebuild contract

`npm run build` validates every referenced local media file, regenerates the ingestion documents, and copies the deployable site into `dist/`. A failed media or schema check stops the build before deployment.

Current verified snapshot:

- HyperFrames: 403 catalog records, 253 motion previews, 19 playable sound effects, 28 production references, and 12 verified ecosystem sources at official catalog commit `74fadf69c464c0e0658bd7a6b740986fc3aceba8`.
- Remotion: 190 browser records, including 125 official visual components, 22 starter-specific animated demonstrations, 32 playable official sound constants, and 11 community libraries at official commit `1201aa5524b30a42d82aebcbf92a682b0522144a`.
