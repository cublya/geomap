# Testing and releases

## Test layers

Run `npm install` first.

| Command | Covers |
| --- | --- |
| `npm run lint` | TypeScript, React, hooks |
| `npm run typecheck` | Source, stories, examples |
| `npm run test` | Unit and component |
| `npm run build` | ESM, types, stylesheet |
| `npx publint` | Export map |
| `npm run build-site` | Storybook and docs |
| `npm run test-storybook:ci` | Interactions and axe |
| `npm run test:e2e` | Screenshots |
| `bash scripts/verify-fixtures.sh` | Vite and Next.js installs |

`npm run verify` runs lint, types, tests, build, publint and a pack dry-run.

## Writing tests

Tests sit beside code (`src/core/*.test.ts`, `src/react/*.test.tsx`). Assert
public behaviour; use fake timers and stop animations or unmount after each.

## Storybook and visual tests

Update baselines only on purpose: `npm run build-site`, run Playwright with
snapshot updates on the baseline platform, inspect every image, commit
replacements and deletions together. CI's platform is the reference.

## Fixture verification

The script packs the real tarball into Vite and Next.js apps, catching bad
exports, missing files and SSR-time browser access. Run it after changing
package metadata, build config, exports or styles.

## Documentation checks

Search docs and examples for old names:

```sh
rg "OldProp|oldDefault" README.md CONTRIBUTING.md docs examples stories
```

Markdown snippets are not typechecked; check local links after renames.

## Release procedure

1. Entries under `## [Unreleased]` in `CHANGELOG.md`; call out breaking changes.
2. Run the [full check list](https://github.com/cublya/geomap/blob/main/CONTRIBUTING.md#before-opening-a-pr).
3. Review `npm pack --dry-run`: `dist`, `README.md`, `llms.txt`, `LICENSE`.
4. Date the version heading; set the version in `package.json` and lockfile.
5. Publish from a clean, reviewed checkout.
6. Tag that commit and verify a fresh install.

## Generated ISO data

Run `node scripts/generate-iso.mjs` only to update the identity source. Review the
diff, run unit tests, and note observable changes in the changelog.
