# Working on digital-cv

This is Ernani’s public CV. Read the active change in `openspec/changes/` before editing. Publish only owner-approved facts and contact information in English, Brazilian Portuguese, and Spanish. Do not add private details to source, fixtures, build artifacts, or planning documents.

## Structure

```text
Browser and static-build entry points
  -> route shells -> CV components / design-system reference
  -> shared route and locale model
CV components -> approved content passed as props
CV and design reference -> shared semantic style tokens
```

Today `src/App.tsx` composes the CV, `src/components/sections/` renders content, `src/content/` holds localized facts, `src/i18n/` holds UI labels, and `src/hooks/` handles browser state. Keep facts out of UI and hooks. Keep components and browser state out of content and style tokens. Document and enforce dependency changes rather than bypassing the boundary check.

## Quality

- Run `npm ci` and `npm run check` before review. Keep Vitest unit tests near the code and use Testing Library to assert behavior, not implementation details. Check localized and accessibility-sensitive behavior in the browser as well.
- Use BEM classes and component-owned `.scss` files. Put document defaults in `src/styles/main.scss` and shared theme tokens in `src/styles/theme.scss`. Use standard CSS declarations and custom properties, not Tailwind utilities or inline styles.
- Keep formatting consistent. Run the same formatting and architecture checks locally that CI runs, and resolve warnings before asking for review.
- Keep functions small and purposeful. Give recurring values meaningful names or use shared design tokens. Localize public labels, avoid magic numbers and strings, and remove dead or duplicated logic.

## Delivery

Branch from `main` and open small, short-lived PRs back into it. Use one focused Conventional Commit at a time, such as `feat: add locale routes` or `fix: restore section focus`. Do not rewrite shared history or repurpose a legacy ref. Use SemVer for release tags. Never publish to Pages, tag a release, or change DNS without the agreed release approval.
