# Tasks

## 1. Preserve the baseline and set up safe delivery

- [x] 1.1 Verify the current `main` and `origin/legacy` refs; preserve pre-renewal `main` at `legacy-pre-renewal` without rewriting history. Verify the snapshot resolves to the recorded baseline and the existing legacy ref is unchanged.
- [x] 1.2 Write `AGENTS.md` and update the contributor README with the module map, unit-test expectations, named constants and design tokens, lint and spacing rules, small Conventional Commits, short-lived PRs into `main`, and SemVer releases. Verify every documented local check against the repository scripts.
- [x] 1.3 Add deterministic formatting, TypeScript, Oxlint, Vitest, and import-boundary checks; run them on pull requests. Prove that a deliberate boundary violation and a formatting violation fail locally, then remove the temporary violations.
- [ ] 1.4 Gate Pages deployment before merging feature work. Separate PR checks from explicitly approved production publication; verify an ordinary PR or unapproved `main` update cannot replace the Pages release. Document the release trigger and permissions.

## 2. Implement the approved editorial baseline

- [x] 2.1 Replace the legacy locale content with the approved profile, contact, experience, and education in [design.md](design.md). Normalize public contact URLs. Add unit checks for matching structured facts across locales, the correct LinkedIn and email links, and omission of disallowed fields without copying the phone number into fixtures.
- [x] 2.2 Render only Profile & Contact, Experience, and Education, in that order, and remove the app-provided print/PDF control, unused integration, and unused strings. Add rendered tests across locales for the order, approved links, and absence of omitted sections and print controls.
- [x] 2.3 Replace Tailwind with BEM styles: `src/styles/main.scss` for document defaults, `src/styles/theme.scss` for theme tokens, and component-owned `.scss` files. Verify the build compiles the styles and no Tailwind dependencies, directives, or utility classes remain.

## 3. Build crawlable localized pages

- [x] 3.1 Configure Vite to generate static HTML for `/`, `/en/`, `/pt-br/`, and `/es/`, with shared React rendering and hydration. Add built-artifact checks for each route, visible CV text without JavaScript, root English without redirect, and correct localized routes on direct entry.
- [x] 3.2 Generate localized titles, descriptions and social metadata, canonical and reciprocal alternate links, and the production sitemap. Verify that each canonical route appears once in the sitemap and every alternate maps to a real localized page. Wire static-output verification into CI.

## 4. Build the reading experience and `/dsgn`

- [x] 4.1 Use the frontend-design skill to refine the red engineering-notebook design against the approved copy. Verify light/dark contrast pairs and review wide/narrow previews with the owner before finalizing typography and palette. Document the accepted tokens and any changes to the draft direction.
- [x] 4.2 Implement the single-column reading layout using component-owned BEM styles, desktop sidebar with a rotated current-section label, a mobile top bar with only the horizontal current-section label, stable anchors, skip link, and GitHub-linked footer. Verify keyboard focus, reflow at 320 CSS pixels, direct anchor entry, and reduced-motion scrolling with browser checks.
- [x] 4.3 Implement the native Lucide language selector and circular System/Light/Dark button. Test localized labels and document language, explicit URL precedence, theme persistence and reset, system theme changes, and readable fallback when storage is unavailable.
- [x] 4.4 Publish the one-page `/dsgn` reference from the shared tokens and production examples. Check direct opening and refresh, live values and examples in both themes, accessible example controls, and complete coverage of the token groups in the spec.
- [ ] 4.5 Review the CV and `/dsgn` against the web-design guidelines and WCAG 2.2 AA. Record automated results plus manual keyboard, screen-reader, contrast, zoom/reflow, focus, and reduced-motion results; fix findings and rerun affected checks.

## 5. Review motion and release

- [ ] 5.1 Before deploying, ask the owner which small interactions, if any, to animate. Record approval or a decision to skip; if adding motion, document tokens and verify its trigger, static alternative, and behavior under reduced motion.
- [ ] 5.2 Run the complete quality pipeline on the release candidate and verify the built artifact has only approved public content, including absence of the old phone number and unapproved Mercado Libre details. Smoke-test locale switching, both themes, direct routes and assets; record the candidate commit, artifact and agreed rollback procedure.
- [ ] 5.3 With explicit release approval and authorized Pages/DNS access, agree the SemVer tag, verify domain ownership, set the Pages custom domain and DNS, deploy, and enforce HTTPS. Verify the tag points to the released commit and that HTTPS, HTTP upgrade, `/`, localized routes, `/dsgn`, and their assets work on `cv.ernani.wiki`.

## Workflow follow-up

- After release verification and owner review, archive the change and verify the four capability specs were promoted to the baseline.
