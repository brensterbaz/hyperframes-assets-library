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

## Hermes and Mission Control endpoints

Replace `https://YOUR-DEPLOYMENT.vercel.app` with the production URL.

| Consumer | Preferred URL | Format |
| --- | --- | --- |
| Hermes routing | `https://YOUR-DEPLOYMENT.vercel.app/llms.txt` | Plain-text resource index |
| Mission Control | `https://YOUR-DEPLOYMENT.vercel.app/api/catalog` | Structured JSON catalog |
| Obsidian | `https://YOUR-DEPLOYMENT.vercel.app/obsidian` | Markdown with YAML frontmatter |
| Monitoring | `https://YOUR-DEPLOYMENT.vercel.app/api/health` | JSON status and counts |
| Human review | `https://YOUR-DEPLOYMENT.vercel.app/` | Interactive visual atlas |

The machine endpoints allow cross-origin reads. Media paths are relative to the deployment origin. Every record has a stable `id`, `collection`, `kind`, `licenseSignal`, source URL, and any available poster, motion, or audio URL.

## Rebuild contract

`npm run build` validates every referenced local media file, regenerates the ingestion documents, and copies the deployable site into `dist/`. A failed media or schema check stops the build before deployment.

Current verified snapshot:

- 363 catalog records
- 245 motion previews
- 19 playable sound effects
- Official registry commit `74fadf69c464c0e0658bd7a6b740986fc3aceba8`
