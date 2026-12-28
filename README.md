# Digitakt Mod Index

Independent directory of Elektron Digitakt and Digitakt II firmware mods, machines, effects, sequencers, stock OS requirements, and build-specific test evidence. Not affiliated with Elektron.

- [Interactive website](https://bassimatte.github.io/digitakt-mod-index/)
- [Firmware compatibility planner](https://bassimatte.github.io/digitakt-mod-index/#planner)
- [Complete readable catalog](https://bassimatte.github.io/digitakt-mod-index/catalog.html)
- [Release and audit history](https://bassimatte.github.io/digitakt-mod-index/updates.html)
- [Atom feed](https://bassimatte.github.io/digitakt-mod-index/updates.xml)
- [Machine-readable catalog](https://bassimatte.github.io/digitakt-mod-index/catalog.json)
- [Project and capability data](https://bassimatte.github.io/digitakt-mod-index/discovery.json)

## Maintenance

No server, account, or build dependencies for visitors. The static index offers capability browsing, verified-evidence filters, device/OS and feature planning, exact-build comparison, shareable URLs, ecosystem navigation, local watchlists, and crawlable project pages. Watchlists are local to the browser; the Atom feed is public. Planner matches are documented capabilities, not firmware packages or guarantees of simultaneous operation. The site does not distribute firmware.

Update catalog.js, the visible audit date in index.html, updates.json and curated tags/dependencies in scripts/discovery-data.mjs as appropriate. Run:

```sh
node scripts/build-discovery.mjs
node scripts/validate.mjs
```

Commit source and all generated files together. See AGENTS.md. Deploy on GitHub Pages at main/root. Original authors retain rights to their firmware and media. Use author instructions for installation and recovery.

## Mobile and search QA

- Responsive navigation, touch controls, on-phone comparison cards and accessible share dialogs.
- Static [all-project directory](https://bassimatte.github.io/digitakt-mod-index/projects/) and [sitemap](https://bassimatte.github.io/digitakt-mod-index/sitemap.xml).
- Run `node scripts/validate.mjs` to validate all indexable HTML pages, canonical URLs, metadata and local references.
- For browser tests, install Playwright (`npm install --no-save --no-package-lock playwright@1.58.2`, `npx playwright install chromium webkit`) then run `node scripts/mobile-smoke.mjs`.
- Submit the sitemap in Google Search Console under the URL-prefix property for the public site. Indexing decisions are Google's; sitemap submission is discovery, not proof that all pages are indexed.
