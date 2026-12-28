# Digitakt Mod Index maintenance

The GitHub Pages website is public. Do not remove its crawler discovery files or add `noindex` or bot restrictions. After updating `catalog.js` and the visible catalog date in `index.html`, run `node scripts/build-discovery.mjs` and commit the regenerated discovery files along with the source changes. Keep the date accurate and the existing interactive directory intact; all readable and machine-readable catalog views must remain synchronized.
