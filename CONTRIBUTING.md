# Contributing

Open an issue first for anything larger than a small fix, so we can agree on the approach.

## Check

One command runs everything a change must pass: the manifest and version rules, the build, the tests and the official Obsidian lint.

```bash
npm ci
./scripts/check.sh
```

Enable the pre-push hook once per clone so the check runs before every push:

```bash
git config core.hooksPath .githooks
```

The check runs on any machine. One exception, for people who keep plugin work on a single machine: if `~/.config/obsidian-plugin/dev-host` (under `XDG_CONFIG_HOME` when set) exists, the check and the hook stop unless it names this machine.

GitHub Actions is not in use for this repository. A pull request merges after `./scripts/check.sh` passed locally on its head commit; say so in the pull request.

## Rules

- One part is one setting, one class on the body and its rules in `styles.css`; the list is in `src/parts.ts` and a test keeps it in step with the stylesheet.
- Hide with CSS. Do not move, remove or restyle Obsidian's elements from code.
- Every selector in `styles.css` starts with `body.hide-ui-…`, without `!important` and without `:has`.
- No runtime dependencies. UI text is English. No network access, no telemetry.
- A new part needs a check in a real vault, in the dark and the light colour scheme: see [how it works](docs/how-it-works.md).

## Images

The images in `docs/images/` are real captures from a test vault with made-up notes, and `assets/hero.png` is drawn from `assets/hero.svg`; see [docs/screenshots.md](docs/screenshots.md) to make them again.

Be kind and stay on the subject: [code of conduct](CODE_OF_CONDUCT.md).
