# Verification record

Application commit: `49c8c80a0efcd3d16a42ebe10d05c0bf930b04cc`.
Full quality receipt: 2026-11-29T00:04:52.173Z (UTC).

The required `npm run quality` passed tracked-file hygiene, TypeScript, 43 application tests, 3 collector tests, 12 delivery guard tests, production build, responsive browser smoke and generated-file hygiene. No skipped tests were recorded. Local runtime was Node 23.11.0; delivery workflows use Node 24. A separate Node 24 integration run remains a deployment check.

Browser journeys passed at 320, 390, 768 and 1440 pixels: article and source reading, section empty state, search and reset, saved-reading add/remove, comparison selection, cited corpus questions, private post report/deletion, correction receipt, policy pages and navigation. No model calls or emails were made. Desktop and mobile screenshots were inspected; local images are retained under ignored `.data/qa/`.

Static delivery was checked separately with `quality/static-smoke.mjs`: mobile layout, search, saved reading, corpus questions, comparison changes, collection metadata, and disabled private-service forms. `quality/check-site.mjs` passed all internal links and anchors across 34 HTML files.

A real collection request retrieved five approved CC0 object metadata records with no failures. Collector regression tests cover rights/scope checks, duplicate and partial results, and preserving the prior edition after a total failure.

Live PostgreSQL/S3/provider integration, model-backed analysis, email-client rendering and post-deployment checks are not claimed. Specialist news permissions, final policies and editorial publication approval remain pending. The public delivery is prepared as a draft release, not an approved production launch.
