# Verification record

Application commit: `dcdfc612e88392b1e2ff5719f00680ed14b4c706`.
Full quality receipt: 2026-11-29T06:13:42.511Z (UTC).

The required `npm run quality` passed tracked-file hygiene, TypeScript, 46 application tests, 3 collector tests, 12 delivery guard tests, production build, responsive browser smoke and generated-file hygiene. No skipped tests were recorded. Quality scripts use the packaged Node 22.23.4 runtime; delivery workflows use Node 24. A full Node 24 application integration run remains a deployment check.

Browser journeys passed at 320, 390, 768 and 1440 pixels: article and source reading, section empty state, search and reset, saved-reading add/remove, comparison selection, cited corpus questions, private post report/deletion, correction receipt, policy pages and navigation. No model calls or emails were made. Desktop and mobile screenshots were inspected; local images are retained under ignored `.data/qa/`.

Static delivery was checked separately with `quality/static-smoke.mjs`: mobile layout, exhibition filters and reset, search, saved reading, corpus questions, comparison changes, collection metadata, and disabled private-service forms. `quality/check-site.mjs` passed all internal links and anchors across 52 HTML files.

A real collection request retrieved five approved CC0 object metadata records with no failures. Collector regression tests cover rights/scope checks, duplicate and partial results, and preserving the prior edition after a total failure.

Live PostgreSQL/S3/provider integration, model-backed analysis, email-client rendering and post-deployment checks are not claimed. Specialist news permissions, final policies and editorial publication approval remain pending. The public delivery is prepared as a draft release, not an approved production launch.

The AI finish reviewer passed the confirmation batch: artwork rendering, photography chronology, exhibition-guide status and archive hierarchy findings were resolved. The review used desktop/mobile captures and narrow source changes; it was not a human editorial approval or an external fact-check. Static export now resolves completed streamed boundaries before stripping runtime scripts; the exported reader browser journeys passed after this correction.

The artwork-viewer follow-up passed the full quality run and static-reader smoke checks. Browser journeys at 320, 390 and 1440 pixels verify keyboard opening, zoom/fit, retained CC0 credits, close/reopen, focus and reading-position restoration, plus failed-image recovery. Desktop and phone viewer captures were inspected. The direct image link remains the no-JavaScript fallback. This follow-up did not rerun the earlier AI finish review.

The content-depth follow-up passed the required quality run: two extended source-based features, chapter links and phone contents navigation, a prints classification and the static-specific research-question privacy notice. The source JSON retains paragraph-level citations and update dates. The feature captures were inspected at desktop and phone widths. No independent two-agent critique has run for this follow-up; permission is pending.

Reader-context fixes were first reproduced against the prior app and static export. The passing regression journeys now cover guide filters across reload, full-guide navigation and browser Back; correction-target prefilling with HTTP(S) validation; invalid query recovery; duplicate-comparison warning and recovery; and browser-generated source links respecting the deployment base. The required quality run and separate static reader smoke checks passed. Existing private-service restrictions remain enforced.
