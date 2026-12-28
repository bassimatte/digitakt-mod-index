# Digitakt Mod Index maintenance

Public static GitHub Pages site. Preserve catalog data, evidence scope, grouping, filters, planner, comparison, watchlist, updates and map. Do not add community reporting, private content, noindex or crawler restrictions.

For each meaningful change:
1. Update catalog.js and the visible "Catalog updated ·" date in index.html. Record only dated, evidence-backed releases or audit changes in updates.json; do not fabricate release dates or hardware testing. Retain prior history.
2. Review scripts/discovery-data.mjs for narrow planner feature membership, ecosystem relationships and category navigation. Curated feature lists must name actual entry IDs, and new builds should get tags only when explicit. Do not infer cross-mod interoperability. Distinguish research, tool, emulator and hardware evidence. Preserve record IDs and stable project slugs.
3. Run node scripts/build-discovery.mjs. Commit all generated discovery files (index.html, catalog.html, catalog.json, discovery.js/json, projects/*.html, updates.html/xml, llms.txt, robots.txt, sitemap.xml) and changed source together. Confirm no obsolete pages or broken local references.
4. Check entry and project counts, source links, exact OS versions, canonical URLs, feed and sitemap. Test filters, exact-build comparisons and planner. Verify the Pages workflow.
