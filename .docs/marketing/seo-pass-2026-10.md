# SEO and content pass, October 2026

Scope: developer discoverability for the library and its Pages site. Decision: no
blog; a library this size is better served by guides next to the API.

## Completed

Two guides in `docs/guides/`, VitePress metadata, README and `llms.txt` links.

## Proposed GitHub settings

- Description: "React components for world maps and globes on d3-geo:
  choropleths, rotatable globes, routes and cameras, rendered to SVG or Canvas."
- Topics: `react`, `map`, `world-map`, `globe`, `d3-geo`, `choropleth`,
  `topojson`, `geojson`, `natural-earth`, `cartography`, `data-visualization`,
  `typescript`, `svg`, `canvas`.

## Findings

- `/geomap/robots.txt` is never read (only a host root counts;
  `https://cublya.github.io/robots.txt` was 404). Submit both sitemaps,
  `https://cublya.github.io/geomap/sitemap.xml` and `.../geomap/docs/sitemap.xml`,
  under a Search Console URL-prefix property.
- Storybook stories have no metadata; only its root is in the sitemap.
- Keywords: [keywords.md](../../.references/seo/keywords.md); volumes `No data`.

## Product name outside the constant

Rename checklist if "Geomap" changes:
- `docs/.vitepress/config.ts`: `brand.name` (one place).
- `docs/index.html`: title, OG/Twitter tags, JSON-LD, header, alt text (10).
- `README.md`: logo alt text.
- `docs/public/brand/logo-*.svg`: wordmarks (3).
- `scripts/og/render-og.mjs`: OG image text; regenerate `docs/assets/og-image.png`.
- Package name `@cublya/geomap`, repository URL and the `geomap-*` CSS classes
  and `data-geomap-part` attributes are public API: renaming them is a breaking
  release, not a copy change.

## Checks (2026-10-18)

Guide snippets passed `tsc --noEmit`; choropleth lookup claims checked against
`src/core/geodata.ts`; VitePress dev compiled changed pages; cited URLs loaded
(the Equal Earth DOI publisher blocks scripted fetches). Not run: `build-pages`,
`docs:build`, `verify`.

## Next steps

1. Inspect a built guide's `<head>` and sitemap `<lastmod>`.
2. Verify Search Console and submit sitemaps.
3. Guide candidates: great-circle flight routes; static social-card maps.
4. Check search data on 2027-01-18.
