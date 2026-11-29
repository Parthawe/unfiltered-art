# Verification record

Application commit: `56cce898e67a84cd0dd3afdd8dbfdeeda710e687`.
Full quality receipt: 2026-11-29T07:03:43.236Z (UTC).

The required `npm run quality` passed tracked-file hygiene, TypeScript, 46 application tests, 3 collector tests, 12 delivery guard tests, production build, responsive browser smoke and generated-file hygiene. No skipped tests were recorded. Quality scripts use the packaged Node 22.23.4 runtime; delivery workflows use Node 24. A full Node 24 application integration run remains a deployment check.

Browser journeys passed at 320, 390, 768 and 1440 pixels: article and source reading, section empty state, search and reset, saved-reading add/remove, comparison selection, cited corpus questions, private post report/deletion, correction receipt, policy pages and navigation. No model calls or emails were made. Desktop and mobile screenshots were inspected; local images are retained under ignored `.data/qa/`.

Static delivery was checked separately with `quality/static-smoke.mjs`: mobile layout, exhibition filters and reset, search, saved reading, corpus questions, comparison changes, collection metadata, and disabled private-service forms. `quality/check-site.mjs` passed all internal links and anchors across 53 HTML files.

A real collection request retrieved five approved CC0 object metadata records with no failures. Collector regression tests cover rights/scope checks, duplicate and partial results, and preserving the prior edition after a total failure.

Live PostgreSQL/S3/provider integration, model-backed analysis, email-client rendering and post-deployment checks are not claimed. Specialist news permissions, final policies and editorial publication approval remain pending. The public delivery is prepared as a draft release, not an approved production launch.

The AI finish reviewer passed the confirmation batch: artwork rendering, photography chronology, exhibition-guide status and archive hierarchy findings were resolved. The review used desktop/mobile captures and narrow source changes; it was not a human editorial approval or an external fact-check. Static export now resolves completed streamed boundaries before stripping runtime scripts; the exported reader browser journeys passed after this correction.

The artwork-viewer follow-up passed the full quality run and static-reader smoke checks. Browser journeys at 320, 390 and 1440 pixels verify keyboard opening, zoom/fit, retained CC0 credits, close/reopen, focus and reading-position restoration, plus failed-image recovery. Desktop and phone viewer captures were inspected. The direct image link remains the no-JavaScript fallback. This follow-up did not rerun the earlier AI finish review.

The content-depth follow-up passed the required quality run: two extended source-based features, chapter links and phone contents navigation, a prints classification and the static-specific research-question privacy notice. The source JSON retains paragraph-level citations and update dates. The feature captures were inspected at desktop and phone widths. No independent two-agent critique has run for this follow-up; permission is pending.

Reader-context fixes were first reproduced against the prior app and static export. The passing regression journeys now cover guide filters across reload, full-guide navigation and browser Back; correction-target prefilling with HTTP(S) validation; invalid query recovery; duplicate-comparison warning and recovery; and browser-generated source links respecting the deployment base. The required quality run and separate static reader smoke checks passed. Existing private-service restrictions remain enforced.

The authorized dual-agent AI critique identified five close-reading priorities. The fixes add contextual artwork controls, citation backreferences, browser-only saving disclosure, separate collection browsing and readable phone captions. The bounded reviewer confirmation resolved the interaction/source priorities; a loading-shell capture was corrected with article-readiness waits and the replacement image was inspected. The final quality run passed all checks and static close-reading journeys passed separately. This is AI review and deterministic/browser evidence, not human editorial approval. The 28/40 review score remains the pre-fix baseline; no post-fix score is claimed.

The reading-spread redesign passed required quality and static-reader journeys. Illustrated articles pair the title/opening and subsequent prose with one complete credited artwork; desktop chapter navigation keeps the work visible, while phones use a linear sequence. The compact reading header, collapsed contents, object medium/dimensions and correction links were checked. New browser assertions verify side-by-side opening geometry and a visible artwork after the chapter scroll settles. Captures wait for decoded artwork. A fresh screenshot/source finish reviewer returned PASS with all seven composition criteria kept; the review did not cover other artwork proportions or the wider publication.
