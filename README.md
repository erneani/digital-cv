# Digital CV

Vinícius Ernani’s public CV, built with Vite, React, and TypeScript. See [AGENTS.md](AGENTS.md) for the repository map, content review rules, and contribution workflow. The [renewal plan](openspec/changes/renew-digital-cv/) defines the requirements before implementation.

## Local development

Use Node.js 22 (22.12 or newer) and npm.

```sh
npm ci
npm run dev
```

Before opening a PR, run:

```sh
npm run check
```

`npm run check` runs formatting, import boundaries, lint, tests, TypeScript, and the production build. The build generates and verifies static pages for `/`, `/en/`, `/pt-br/`, and `/es/` in `dist/`, including localized SEO metadata and the sitemap. Use `npm run preview` to serve the generated pages locally and `npm run format` to fix formatting.

Keep changes small and open PRs from short-lived branches into `main`. Use Conventional Commits and SemVer for releases.

## Releases

After explicit release approval, a maintainer with Actions write access can run **Deploy to GitHub Pages** manually from `main`, enabling `confirm_production`. PRs and pushes do not trigger deployment. The production workflow runs the full check suite before deploying; only the deployment job receives Pages and OIDC write permissions.
