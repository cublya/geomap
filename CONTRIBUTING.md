# Contributing

```sh
npm install
npm run dev         # watch build
npm run storybook   # :6006
npm run docs:dev    # VitePress
```

Storybook resolves `@cublya/geomap` to `src/` (alias in `.storybook/main.ts`),
so no build step is needed there.

- New component or prop: add a story under `stories/`.
- Logic change: add a Vitest test under `src/**/*.test.ts(x)`.
- Public change: update docs per [what to update](docs/README.md#what-to-update).

## Before opening a PR

Mirrors `.github/workflows/ci.yml`:

```sh
npm run lint
npm run typecheck
npm run test
npm run build
npx publint
npm pack --dry-run --ignore-scripts
npm run build-site
npm run test-storybook:ci
npm run test:e2e
bash scripts/verify-fixtures.sh
```

`npm run verify` skips the Storybook, Playwright and fixture steps.

## Conventions

- TypeScript strict, explicit types over `any`; `import type` for type-only
  imports (`@typescript-eslint/consistent-type-imports`).
- ESM-only, `sideEffects: false`: no module-level side effects.
- In `src/`: no CSS-in-JS, Tailwind or runtime style dependencies. Style through
  SVG attributes, `src/theme.ts` tokens and `.geomap-*` in `src/styles.css`.
- Presets stay generic: no brand colours or product semantics.
- [Conventional Commits](https://www.conventionalcommits.org/), optional scope,
  `!` for breaking changes.

## Releasing

[Semantic Versioning](https://semver.org/), pre-1.0. Add entries under
`## [Unreleased]` in `CHANGELOG.md`. Steps:
[Testing and releases](docs/testing-and-releases.md#release-procedure).
