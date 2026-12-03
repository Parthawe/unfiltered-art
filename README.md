# Unfiltered Art

Public reader delivery for a global English-language visual arts publication. The application source is private at https://github.com/Parthawe/unfiltered-art-app.

This is a research-preview release. Sixteen sourced articles and thirteen cleared artwork reproductions are labelled as editorial drafts. The preview spans painting, sculpture, photography, textiles, ceramics, design, architecture and digital art, with five institution-sourced exhibition listings. Automatic collection updates remain limited to approved Met metadata. Credits, source records and rights evidence are available in the reader.

## Reader behavior

Artwork inspection with zoom and retained credits, search, saved stories, source comparisons and corpus questions work in the browser. Private post/article analysis, corrections and editorial forms are disabled in this static delivery until a separate application service is connected. Newsletter collection and sending are closed.

Journal search covers edition articles. The separate collection register contains checked museum metadata. Saving is browser-local and does not sync across devices.

## Collection

The daily-art workflow refreshes only approved CC0 collection metadata at 09:00 UTC after this release is merged to the default branch. Scheduling can be delayed. These are collection records, not newly published art news. Specialist publisher feeds remain permission-pending. A failed collection leaves the previous metadata edition intact. The collector cannot publish original editorial stories or assessments.

## Checks and release

Run `npm ci --prefix quality`, `npm test --prefix quality`, and `node quality/check-site.mjs . /unfiltered-art`. The reader-checks workflow also runs static browser journeys. The Pages workflow is manual and main-only; it packages only reader HTML, CSS, licensed fonts, cleared artwork, public metadata and the browser controller. It does not deploy private source or APIs.

No production deployment is implied by this branch. Editorial approval, final operator policies, source permissions, private backend provisioning and post-deployment checks remain launch dependencies. Preserve existing news history when preparing future exports. Roll back by redeploying the prior checked reader artifact.

All sections groups this edition into nine art forms and four subjects. Section pages feature a selected lead and compact additional stories. Named-maker browsing and search share exported memberships. The front-page guide shows two selections; the full guide retains all five listings.

Articles retain text, artwork, chapters and sources without JavaScript. Unavailable tools show fallback notices. Browser printing uses a linear article layout with complete artwork credits, draft status and full source URLs.

The Art Letter is the monthly English newsletter. Its first issue has a web edition, HTML email preview, plain-text version and linked image credits. Signup/sending remain closed while the dedicated subscriber service and verified sender are unconfigured. The public reader does not store subscriber addresses.
