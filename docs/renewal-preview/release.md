# Digital CV release checklist

This is a review checklist, not authorization to publish. Use the active OpenSpec change to track completed work.

## Before merging

1. Review and merge `chore/renewal-foundation` into `main` first. Confirm the Pages workflow on `main` has no push or pull-request trigger and that production publication requires a confirmed manual run from `main`.
2. Review the renewal PR against the updated `main`; verify all PR checks pass. The rollback snapshot `legacy-pre-renewal` is for source history, not for redeployment: it predates the public-content removals.
3. Complete the outstanding manual screen-reader pass in [accessibility.md](accessibility.md) and record owner approval before releasing. The candidate adds no motion beyond reduced-motion-aware anchor scrolling.

## Build and publish an approved release

1. On the approved commit, run `npm ci`, `npm run check`, and `npm audit --audit-level=moderate` using Node.js 22. Review `dist/` for approved content only. Smoke-test `/`, `/en/`, `/pt-br/`, `/es/`, and `/dsgn/` locally, including direct links and assets, locale switching, and both themes.
2. Record the deployed commit, Actions run and artifact, and the agreed SemVer tag. Verify that `cv.ernani.wiki` is authorized for the repository before changing DNS. In Pages, use the Actions publishing source and the `cv.ernani.wiki` custom domain. Verify the target shown by GitHub before adding the CNAME; wait for DNS and the certificate and enforce HTTPS when available.
3. With separate approval, dispatch **Deploy to GitHub Pages** from `main` with `confirm_production` enabled. Verify HTTPS on every route, no missing assets, and an HTTP-to-HTTPS redirect. Do not tag or publish from an unreviewed candidate branch.

## Proposed recovery rule — needs owner approval

For a failed first release, do not redeploy `legacy-pre-renewal` or another artifact that contains disallowed information. If there is no verified prior artifact with approved public content, unpublish the site until a reviewed fix can be deployed. For later releases, restore a previously verified artifact or revert through a PR and rebuild. Keep the custom-domain configuration unless it caused the failure.
