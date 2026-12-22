# Proposal

## Why

The current digital CV presents Ernani as a generalist, relies on JavaScript to render his experience, and includes copy and contact details that need a fresh public review. The renewal should help recruiters quickly recognize a senior frontend specialist who works across the full software development lifecycle.

## What Changes

- Inventory the CV on `main` and review existing entries one at a time with Ernani before designing their layout. Publish only approved professional content in Brazilian Portuguese, English, and Spanish. Keep approved email, city/country, GitHub, and LinkedIn; remove the phone number and unapproved project details from the renewed site and its generated artifacts.
- Keep Vite and React. Present approved sections in a single vertical reading column with a responsive sidebar, an active-section indicator, language and system-aware theme controls, smooth anchor navigation when motion is allowed, selective colorful text, and the requested GitHub-linked footer. Remove the site’s print/PDF action from this release.
- Add a one-page `/dsgn` reference with live token values, examples, and usage guidance. Review the visual design and accessibility before approving optional interaction polish and proceeding to deployment.
- Serve indexable, locale-specific CV HTML and deploy verified static output to `https://cv.ernani.wiki` through GitHub Actions and Pages. Verify direct links, DNS, HTTPS, and release recovery before closing the change.
- Add repository-level `AGENTS.md` and automated quality and structure checks. Use short-lived branches into `main`, small Conventional Commits, and SemVer release tags. Preserve the pre-renewal `main` without overwriting the existing divergent `origin/legacy`.

This is a review draft. It records agreed content and brief requirements; proposed defaults and decisions requiring owner approval are called out in the design. No app, Git history, or deployment changes are authorized by this proposal.

## Capabilities

### New Capabilities

- `public-cv-content`: Owner-reviewed professional copy, contact details, and publication boundaries across three locales.
- `cv-reading-experience`: Responsive CV layout, section navigation, language and theme preferences, and accessible interaction.
- `design-system-reference`: Public, one-page token and component guidance backed by the values the site uses.
- `cv-discovery-and-delivery`: Crawlable localized HTML and verified GitHub Pages delivery on the custom domain.

### Modified Capabilities

None. OpenSpec has no baseline capabilities yet; the existing app and its previous design document inform these initial specs.

## Impact

- `src/content/`, `src/i18n/`, CV components and hooks, shared styles, and app-owned print/PDF code.
- Vite HTML and build output, public metadata and routing, `.github/workflows/`, GitHub Pages settings, and DNS for `cv.ernani.wiki`.
- Repository instructions, unit and browser checks, formatting, lint, architecture checks, and release documentation.
- No backend, analytics, or inbox/contact form is introduced. Removing content from the renewed site does not remove it from historical public Git commits; history remediation is outside this change.
