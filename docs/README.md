# Documentation

Guides and API reference for `@cublya/geomap`.

## Previews

| Choropleth | Patterns | Routes |
| --- | --- | --- |
| [![Choropleth map preview](assets/previews/choropleth-basic.png)](getting-started.md) | [![Patterned choropleth preview](assets/previews/choropleth-patterns.png)](theming-and-accessibility.md) | [![Multi-stop route preview](assets/previews/routes-multi-stop.png)](data-and-rendering.md) |
| [Getting started](getting-started.md) | [Theming](theming-and-accessibility.md) | [Data and rendering](data-and-rendering.md) |

| Globe | Light preset | Dark preset |
| --- | --- | --- |
| [![Rotatable globe preview](assets/previews/globe-rotatable.png)](getting-started.md#choose-a-surface) | [![Light theme preview](assets/previews/theme-light.png)](theming-and-accessibility.md) | [![Dark theme preview](assets/previews/theme-dark.png)](theming-and-accessibility.md) |
| [Surfaces](getting-started.md#choose-a-surface) | [Styling model](theming-and-accessibility.md#styling-model) | [Styling model](theming-and-accessibility.md#styling-model) |

## Use

- [Getting started](getting-started.md)
- [API reference](api-reference.md)
- [Data and rendering](data-and-rendering.md)
- [Theming and accessibility](theming-and-accessibility.md)
- [Troubleshooting](troubleshooting.md)
- [Choosing a projection](guides/choosing-a-projection.md)
- [Rendering a choropleth map](guides/choropleth-map.md)

## Maintain

- [Architecture](architecture.md)
- [Testing and releases](testing-and-releases.md)
- [API design notes](api-design.md)
- [Basemap coverage](basemap-coverage.md)
- [Contributing](https://github.com/cublya/geomap/blob/main/CONTRIBUTING.md)
- [Examples](https://github.com/cublya/geomap/tree/main/examples)
- [Changelog](https://github.com/cublya/geomap/blob/main/CHANGELOG.md)

## What to update

Documentation is part of the public API: guides and examples must match the
exported types.

| Change | Update |
| --- | --- |
| Export, prop or default | API reference, design notes, README |
| Data or ISO behaviour | Data and rendering, coverage |
| Theme token or styling hook | Theming and accessibility |
| Interaction or camera | API reference, accessibility |
| Build, test or release | Testing and releases, contributing |
