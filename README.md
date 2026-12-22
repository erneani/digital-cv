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

`npm run check` runs formatting, import boundaries, lint, tests, TypeScript, and the production build. Use `npm run format` to fix formatting.

Keep changes small and open PRs from short-lived branches into `main`. Use Conventional Commits and SemVer for releases. Deployment to GitHub Pages is a separately approved operation; ordinary development should not publish changes.
