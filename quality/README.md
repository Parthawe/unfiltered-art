# Art delivery checks

The required source quality runner executes application tests, collector tests, delivery guard tests, a production build and responsive browser smoke. `quality/smoke.mjs` exercises the local application, including private report deletion and correction receipts; it does not call a model or send email.

`quality/static-smoke.mjs` exercises the public reader: search, saved stories, comparison, corpus questions, collection updates and disabled private-service forms. The public workflow runs this script against its Pages-style subpath. Browser installation on CI uses the locked Playwright package.

`quality/check-site.mjs` validates internal links, anchors, scripts, stylesheets and image references. `quality/hygiene.mjs` rejects credentials, private data and unlicensed reference fonts. Deployment guards reject missing, duplicate, expired or wrong-run artifacts, failed deployment status and timeout.

Active public workflow templates live in `docs/public-workflows/` in the private source and `.github/workflows/` in public delivery. No legacy workflow template in this folder is active.
