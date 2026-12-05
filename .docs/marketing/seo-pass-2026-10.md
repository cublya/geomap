# SEO and content pass, October 2026

Scope: developer discoverability for the library and its Pages site. Decision: no
blog; guides live in the docs next to the API.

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

## Checks (2026-10-18)

Guide snippets typechecked and cited URLs loaded. Not run: `build-pages`,
`docs:build`, `verify`.

## Next steps

1. Inspect a built guide's `<head>` and sitemap `<lastmod>`.
2. Verify Search Console and submit sitemaps.
3. Guide candidates: great-circle flight routes; static social-card maps.
4. Check search data on 2027-01-18.
