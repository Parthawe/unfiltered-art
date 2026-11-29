# Unfiltered Art

Public reader delivery for a global English-language visual arts publication. The application source is private at https://github.com/Parthawe/unfiltered-art-app.

This is a research-preview release. Six sourced introductions and five cleared artwork reproductions are labelled as editorial drafts. The examined collection records come from The Metropolitan Museum of Art, not a representative sample of art reporting. Credits, source records and rights evidence are available in the reader.

## Reader behavior

Search, saved stories, source comparisons and corpus questions work in the browser. Private post/article analysis, corrections and editorial forms are disabled in this static delivery until a separate application service is connected. Newsletter collection and sending are closed.

## Collection

The daily-art workflow refreshes only approved CC0 collection metadata at 09:00 UTC after this release is merged to the default branch. Scheduling can be delayed. These are collection records, not newly published art news. Specialist publisher feeds remain permission-pending. A failed collection leaves the previous metadata edition intact. The collector cannot publish original editorial stories or assessments.

## Checks and release

Run `npm ci --prefix quality`, `npm test --prefix quality`, and `node quality/check-site.mjs . /unfiltered-art`. The reader-checks workflow also runs static browser journeys. The Pages workflow is manual and main-only; it packages only reader HTML, CSS, licensed fonts, cleared artwork, public metadata and the browser controller. It does not deploy private source or APIs.

No production deployment is implied by this branch. Editorial approval, final operator policies, source permissions, private backend provisioning and post-deployment checks remain launch dependencies. Preserve existing news history when preparing future exports. Roll back by redeploying the prior checked reader artifact.
