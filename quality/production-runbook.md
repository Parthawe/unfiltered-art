# Art reader operations

Run the full source quality gate before a release candidate. The public reader-checks workflow validates the delivery tree and its browser journeys. Editorial draft approval and source permissions are separate from automated checks.

The daily collector updates permitted metadata only. Its last-known-good edition survives a total collection failure. The source register discloses its one-institution scope; records are not presented as newly reported news. Monitor `news/latest.json`, workflow failures and collection timestamps. Daily collection is stale after 36 hours; GitHub schedules can be delayed.

The Pages workflow is manual and restricted to main. Package only the allowlisted reader and public assets. Record the tested source commit, public delivery commit, deployment result and prior known-good delivery reference. Post-deployment reading, search and source-link checks are required before describing a release as complete.

Rollback by deploying the previous checked reader artifact. Preserve metadata archive history. Reverting static reader files does not roll back a private analysis database. The new art backend is not provisioned by this research-preview release.

The public main history rules block force pushes and deletion once configured. They do not require human approval for every metadata write. Private hosted Actions are disabled; private source quality runs locally. AI role passes are not independent human editorial reviews.
