# Contributing to Hogwarts Professor's Folio

Thank you for helping improve **Hogwarts Professor's Folio**!

## Development Setup

Requires **Node.js 22+** (`.nvmrc` is set to `22`).

```bash
npm ci
npm run dev
```

To test the Electron desktop shell locally:

```bash
npm run desktop:dev
```

## Required Checks Before Opening a Pull Request

Every PR targeting `main` must pass the regression tests, curriculum integrity validation and a strict TypeScript + Vite build:

```bash
npm run validate
npm test
npm run build
```

Tests use disposable synthetic profiles inside `.build-cache/tests/`; they never load your personal Folio data.
CI runs these checks on Windows and Linux. The committed `.npmrc` keeps `npm ci` consistent with the lockfile's peer dependency settings.

If you modify Electron packaging (`electron/`, `package.json` `build` config, or `build/`), also verify the portable Windows build:

```bash
npm run build:exe
```

## Guidelines

- **Curriculum Integrity & 1890 Era Check:** Preserve all 12 subjects (`360` era-vetted lessons, `10` per year band), `60` classroom twists, and `8` default quick macros unless intentionally expanding them in a way validated by `scripts/validate-curriculum.mjs` (which also enforces zero post-1890 lore/tech leaks).
- **Dual-Surface Contrast:** Verify UI changes across both **Dark Desk** and **Warm Parchment** and all 4 House themes (`Gryffindor`, `Slytherin`, `Ravenclaw`, `Hufflepuff`).
- **Keep Personal Data Out of Git:** Never commit `folio-data.json`, `folio-data.backup.json`, `*.folio-pack.json`, or generated files inside `release/`.
