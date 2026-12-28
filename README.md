# Digitakt Mod Index

An independent directory of Elektron Digitakt and Digitakt II firmware mods, custom machines, effects, sequencers, stock OS requirements, build-specific hardware test evidence and links to original projects. Not affiliated with Elektron.

## Website

- [Interactive index](https://bassimatte.github.io/digitakt-mod-index/)
- [Readable catalog](https://bassimatte.github.io/digitakt-mod-index/catalog.html)
- [Machine-readable JSON catalog](https://bassimatte.github.io/digitakt-mod-index/catalog.json)

## Maintenance

The website is static and needs no server, libraries or runtime dependencies. The source of truth is `catalog.js`. Update the visible catalog date in `index.html` when the catalog changes, then regenerate the HTML fallback, full catalog, JSON, sitemap and AI-readable guide:

```sh
node scripts/build-discovery.mjs
```

Serve the directory with any web server, or on GitHub Pages from the repository root (`main` branch). The existing hosted site can remain online while migration is validated. The project is a directory, not firmware or a firmware distribution service. Original projects retain their own licenses and rights; the catalog does not grant rights to any third-party firmware or media.
