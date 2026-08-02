# Three.js Asset Atlas implementation plan

## Outcome

Add a third, independently addressable `/three` page to the existing Video Asset Atlas. It must work as both a visual research document and a practical playground: visitors can select animated procedural specimens, orbit/pan/zoom them in a real Three.js scene, inspect their reuse recipe, and search a conservatively licensed ecosystem ledger.

## Architecture

- Pin `three@0.185.1` and copy its browser module plus `OrbitControls` into the static build. The deployed page must not depend on a third-party CDN.
- Keep one shared WebGL renderer for performance. A specimen registry swaps scene groups and update functions without recreating the renderer.
- Use built-in geometry and generated point/line data so the page needs no unlicensed model files.
- Use a hemisphere key/fill and a shadow-casting directional light, with bounded shadow frustum and 1024px shadow map.
- Store researched code libraries and asset collections in `research/three-sources.json`; generate browser data, JSON, Markdown, health, atlas routing, and `llms.txt` entries during the normal build.
- Clearly distinguish permissively licensed code, repositories without a detected licence, archived projects, CC0 assets, and sources whose licence varies per asset.

## Page structure

1. Three.js hero and controls legend.
2. Sticky interactive specimen studio with 24 selectable animated objects.
3. Searchable free-code ecosystem ledger with setup commands and reuse prompts.
4. Free models, textures, HDRIs, and sample-asset ledger with licence cautions.
5. Research methodology and ingestion endpoints.

## Verification

- `npm run build` validates the source records and emits all static files.
- Browser test desktop and mobile routes, WebGL initialization, specimen switching, orbit controls, pause/reset/wireframe controls, search, copy actions, and ingestion URLs.
- Commit and push to the existing GitHub repository, then deploy the same project to Vercel production.
