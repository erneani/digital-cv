# Renewal accessibility review

## Verified on the local production build

- Chromium loaded each locale and the design reference directly. `/dsgn` redirects to its static directory index without hydration errors.
- Keyboard navigation reached the skip link and moved focus to the CV. Section links moved focus to visible destinations; the sidebar updated its current-section marker.
- All three locales reflowed at 320 CSS pixels with the native selector, round theme button, and horizontal current-section label. Chromium verified the −90-degree label and selector in a content-sized desktop rail (63 CSS pixels at a 1200-pixel viewport), preservation of the section fragment when switching locale, and the no-script locale links. The English CV and `/dsgn` also reflowed at 200% root text size in an 800 CSS-pixel viewport in the earlier layout.
- Explicit themes persisted across reloads. Resetting to System restored OS preference changes; the `/dsgn` color values updated to match. Reduced motion disabled smooth scrolling.
- Accent-on-paper contrast was 6.54:1 (light) and 7.97:1 (dark). Muted text measured 8.03:1 and 9.42:1, and control outlines measured 5.21:1 and 5.73:1.
- Axe reported no violations in its WCAG-tagged automated rules for the three locales and `/dsgn`, in both light and dark.
- Chromium's accessibility tree exposed the main landmark, page heading, and labeled theme control in the earlier layout. The revised controls were checked with axe and browser interaction tests. Neither check is a manual screen-reader pass.
- `npm audit --omit=dev` reported no runtime dependency advisories at the time of this check. Development-tooling advisories from the full audit are not covered by that finding.

## Still required before release

Run a manual screen-reader pass on the CV and `/dsgn`: check heading and landmark navigation, language changes and the locale labels, the single current-section label, and the announcement of the round theme button’s current mode and next action. No screen reader was available in the development environment. Do not treat the automated results as a claim of WCAG 2.2 AA conformance.
