# Agent notes

- Obsidian plugin in TypeScript, bundled with esbuild into `main.js` (not tracked). No runtime dependencies.
- The one check: `./scripts/check.sh` (shared `check-obsidian.sh`: manifest, versions, build, `node --test`, official lint). The pre-push hook runs it too.
- The plugin hides seven parts of the interface and nothing else. One part is one setting, one class on the body and its rules in `styles.css`; the list lives in `src/parts.ts`, free of Obsidian, and `test/` keeps it in step with the stylesheet.
- Hide with CSS only: no DOM changes, no `!important`, no `:has`, every selector under `body.hide-ui-…`. See `docs/how-it-works.md`.
- Selectors are written from Obsidian's own DOM. Do not copy code or selectors from other plugins.
- UI text in English. No network access, no telemetry.
- Work goes Issue → branch → pull request → merge. GitHub Actions is not in use: merge on a green local `./scripts/check.sh` and say so in the pull request. Add no workflows.
- Releases and the community submission only on the maintainer's instruction: `RELEASING.md`.
