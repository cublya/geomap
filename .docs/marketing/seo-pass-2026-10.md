# SEO and content pass, October 2026

Scope: developer discoverability for the library and its Pages site. Decision: no
blog; a library this size is better served by guides next to the API.

## Completed

- Two guides in the docs, linked from the sidebar, docs index, data and
  rendering guide, README, landing page and `llms.txt`:
  - `docs/guides/choosing-a-projection.md`: area ratios measured on real
    polygons (Mercator, Natural Earth, Equal Earth), which countries the 180°
    seam splits at a given rotation, custom projection factories, globe versus
    flat map.
  - `docs/guides/choropleth-map.md`: resolution and coverage, joining by ISO
    code and listing unmatched rows, Natural Earth conventions that change a
    fill (overseas departments, shared codes, features without ISO codes,
    boundary views), class breaks with d3-scale, WCAG 1.4.1, static export.
- VitePress metadata: product identity in one `brand` constant in
  `docs/.vitepress/config.ts`; descriptive title for the docs home; `og:type`
  `article` on guides; JSON-LD `SoftwareSourceCode` on the docs home and
  `TechArticle` on guides; `lastUpdated` for sitemap `<lastmod>`, with the Pages
  workflow checking out full history so dates are per page.
- README: plain first paragraph, links to docs and Storybook, a "When to use
  it" table by category, real badges (npm version, CI, licence), guide links.
  Removed an internal line about replacing maps in other apps.
- `package.json`: description, `author`, `homepage`, `bugs`, broader keywords.
- `llms.txt`: absolute links to the hosted docs (the relative links did not
  resolve from the npm tarball), guides added, and the file is now copied to
  the Pages site root by `build-pages`.
- Em dashes removed from the landing page OG alt text, the docs description
  and the Pages workflow comment.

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
