# Design

## Context

See [proposal.md](proposal.md) for the change’s goals. `main` at `33823fd` already has Vite, React, strict TypeScript, Tailwind, i18next UI strings, typed locale content, Vitest/Testing Library, Oxlint, and browser print. The CV renders client-side from a generic English HTML shell. The existing Pages workflow deploys from every `main` push, and Vite is configured for `/digital-cv/`, not a custom-domain root. The prior design favors an RFC-like monochrome document with a non-sticky header; the new brief adds a sidebar, restrained color, and a live reference.

## Goals / Non-Goals

**Goals:** Keep the CV immediately readable without JavaScript; use the same reviewed facts in every rendition; keep route, theme, and token behavior easy to test; and make the production switch interruptible and reversible.

**Non-Goals:** Introduce a runtime server, CMS, generic design-system framework, scroll animation library, app-provided print or PDF export, or history rewrite.

## Decisions

### 1. Content first, with publication reviewed explicitly

Inventory `src/content/{en,pt-br,es}.ts` and the UI strings on the recorded `main`. Review profile and contact, then each experience entry, education, languages, interests, community, and optional projects one at a time. Record approved, revise, omit, or pending per item; do not copy unpublished details into Git-tracked planning artifacts. Dates, titles, achievements, and language levels are claims to verify; never infer metrics or automatically update a claim such as “7 years.” Finalize public sections and their order before laying them out. Keep shared facts and contact URLs canonical while allowing idiomatic translations. Prefer no section to a placeholder or unreviewed carryover.

| Status | Content |
| --- | --- |
| Agreed positioning | Senior Software Engineer specializing in frontend; always works across the full software development lifecycle. |
| Approved English opening | **Senior Software Engineer · Frontend Specialist** — “I specialize in frontend engineering and work across the full software development lifecycle, from defining the problem to maintaining software in production.” |
| Approved Brazilian Portuguese opening | **Engenheiro de Software Sênior · Especialista em Frontend** — “Sou especialista em engenharia frontend e atuo em todo o ciclo de desenvolvimento de software, da definição do problema à manutenção em produção.” |
| Approved Spanish opening | **Ingeniero de software sénior · Especialista en frontend** — “Me especializo en ingeniería frontend y trabajo en todo el ciclo de desarrollo de software, desde la definición del problema hasta el mantenimiento en producción.” |
| Approved contacts | Existing email, Natal, Brazil, GitHub (`https://github.com/erneani`), and LinkedIn (`https://www.linkedin.com/in/vinicius-ernani/`). Omit phone. |
| Verified Mercado Libre role | Senior Software Engineer, February 2024–present. |
| Approved Mercado Libre accomplishments | “Led development from design through initial implementation, building the first version and aligning key technical decisions with the tech lead.” “Build accessible, multilingual interfaces for the Marketplace.” Do not name or describe the service or publish results. |
| Approved Mercado Livre accomplishments (pt-BR) | “Liderei o desenvolvimento desde a concepção até a implementação inicial. Desenvolvi a primeira versão e alinhei as principais decisões técnicas com a liderança técnica.” “Desenvolvo interfaces acessíveis e multilíngues para o marketplace.” |
| Approved Mercado Libre accomplishments (es) | “Lideré el desarrollo desde el diseño hasta la implementación inicial. Construí la primera versión y acordé las decisiones técnicas clave con quien lideraba el equipo técnico.” “Desarrollo interfaces accesibles y multilingües para el marketplace.” |
| Approved Mercado Libre technologies | React, Java with Spring, GitHub Actions, Jest, and React Testing Library. Present as one concise line. Unreviewed legacy claims are not carried forward. |
| Verified Thoughtworks role | Software Consultant, May 2021–January 2024. |
| Approved Thoughtworks financial application accomplishment | “Maintained and helped scale a business-critical financial spreadsheet application for a U.S. real estate client.” |
| Approved Thoughtworks mathematical application accomplishment | “Helped build a globally distributed mathematical application that used real-time data for a U.S. energy client.” |
| Approved Thoughtworks customer retention accomplishment | “Advised an energy client on technical and business decisions aimed at improving customer retention.” |
| Approved Thoughtworks accomplishments (pt-BR) | “Mantive e ajudei a escalar uma aplicação de planilhas financeiras essencial para a operação de um cliente do setor imobiliário nos EUA.” “Ajudei a desenvolver uma aplicação matemática distribuída globalmente que usava dados em tempo real para um cliente do setor de energia nos EUA.” “Assessorei um cliente do setor de energia em decisões técnicas e de negócio voltadas à retenção de clientes.” |
| Approved Thoughtworks accomplishments (es) | “Mantuve y ayudé a escalar una aplicación de hojas de cálculo financieras crítica para las operaciones de un cliente del sector inmobiliario en Estados Unidos.” “Ayudé a desarrollar una aplicación matemática distribuida globalmente que utilizaba datos en tiempo real para un cliente del sector energético de Estados Unidos.” “Asesoré a un cliente del sector energético en decisiones técnicas y de negocio orientadas a mejorar la retención de clientes.” |
| Approved Thoughtworks technologies | TypeScript, JavaScript, Node.js, React, Python, Angular, Java, C#. Keep this order to reflect relative use and show backend breadth alongside frontend work. |
| Verified Globo.com role | Smart TV Software Engineer, September 2020–April 2021. |
| Globo.com rendering library accomplishment | “Co-developed a rendering library for Globoplay’s smart TV app that reduced memory use so older TVs could render the interface.” Do not add an unverified performance figure. |
| Approved Globo.com fallback accomplishment | “Co-developed a fallback system to keep Globoplay playback running during peak hours.” Keep it separate from the rendering library; no audience or screen-time figure is approved. |
| Globo.com device context accomplishment | “Co-developed a shared context that let components read device information without fetching it individually.” |
| Approved Globo.com accomplishments (pt-BR) | “Desenvolvi em equipe uma biblioteca de renderização para o app do Globoplay em smart TVs. Ela reduziu o consumo de memória e permitiu que TVs mais antigas exibissem a interface.” “Ajudei a desenvolver um mecanismo de fallback para manter a reprodução do Globoplay nos horários de pico.” “Ajudei a desenvolver um contexto compartilhado que permitia aos componentes acessar informações do dispositivo sem buscá-las individualmente.” |
| Approved Globo.com accomplishments (es) | “Colaboré en el desarrollo de una biblioteca de renderizado para Globoplay en televisores inteligentes. Redujo el consumo de memoria y permitió mostrar la interfaz en modelos más antiguos.” “Colaboré en el desarrollo de un mecanismo de respaldo para mantener la reproducción de Globoplay durante las horas de mayor demanda.” “Ayudé a desarrollar un contexto compartido que permitía a los componentes acceder a la información del dispositivo sin consultarla por separado.” |
| Approved Globo.com technologies | JavaScript, React, Canvas API, Redux, GraphQL, Cypress, Storybook. |
| Verified UFRN education | Bacharelado em Tecnologia da Informação (Bachelor’s degree in Information Technology), Universidade Federal do Rio Grande do Norte, 2019–2024. |
| Verified IFRN education | Técnico em Informática (Technical Diploma in Informatics), Instituto Federal de Educação, Ciência e Tecnologia do Rio Grande do Norte, 2015–2019. |
| Verified IMD education | Técnico em Informática para Internet (Technical Diploma in Web Computing), Instituto Metrópole Digital, 2017–2020. |
| Approved education labels (es) | UFRN: Grado universitario en Tecnología de la Información. IFRN: Título técnico en Informática. IMD: Título técnico en Informática para Internet. Keep the official Portuguese institution names. |
| Omit spoken-language proficiency | Remove the legacy Languages section in all locales. Keep the site language selector for Brazilian Portuguese, English, and Spanish. |
| Omit interests | Remove the legacy Interests section and its navigation item in all locales. |
| Omit community and projects | Remove the legacy Community placeholder. No Community or Projects section is planned for this release. |
| Approved section order | Profile & Contact → Experience → Education. Use that order for the reading column and its current-section status in all locales. |

Use full HTTPS URLs as link targets, not a mix of URL fragments and full URLs; `ProfileSection.tsx` currently prefixes LinkedIn with `https://`, which would break the supplied URL verbatim. Use a descriptive link name and `mailto:` for email. Remove the current print action, its unused `react-to-print` integration, and related UI strings. The browser’s own Print command is unaffected; a dedicated print layout is not a release requirement.

### 2. Static HTML for each CV locale

Use a Vite build-time React render entry for the CV and design reference, reusing the typed content and components that the browser hydrates. No runtime server. This is preferable to a client-only SPA (empty first response, fallback routing) or maintaining separate HTML templates (content drift). Generate physical directory indexes for deep links; use real links for language navigation. Initialize hydration from the served locale and keep browser-dependent enhancements out of the static render. Build verification must inspect the generated HTML, not just the hydrated DOM.

**Confirmed CV routes:** `/` serves the English CV without redirecting per visitor. `/en/`, `/pt-br/`, and `/es/` are stable, shareable locale URLs; a direct locale URL wins over prior selections. Canonicalize `/` to `/en/` and use `/en/` as `x-default`. `/dsgn` serves the reference using a directory index, permitting a normal trailing-slash redirect. Keep the sitemap and `hreflang` URLs consistent with canonical URLs. Use localized titles/descriptions and social preview metadata; don’t promise search rankings. Verify canonical URLs against the production hostname, asset base, and actual status codes.

### 3. Editorial layout with one accent system

Remove Tailwind and its Vite plugin. Use standard CSS declarations and custom properties in SCSS files, with Sass only for stylesheet organization. `src/styles/main.scss` owns document defaults and loads `src/styles/theme.scss`, which owns semantic tokens and theme overrides. Co-locate each presentation component’s styles in its own `.scss` file, imported by that component, and name block, element, and modifier classes using BEM. Avoid utility classes, inline styles, and cross-component selector overrides.

Confirmed direction: a more expressive engineering notebook, with red as the main accent. Explore a red editorial margin: an oversized name and a red bracket that marks the current section in the sidebar, echoed by a short rule beside the opening profile. Concentrate the bold treatment in those elements so experience and education still read like a professional document. Left-align prose and use an approximately 65–75 character measure, straightforward headings, and enough spacing to distinguish roles without card grids. The reviewed desktop and mobile previews use the system sans stack for navigation and body, and Georgia with serif fallbacks for the name and section headings. Keep those stacks: the deliberate distinction needs no external font download.

Accepted palette: light paper `#F8F7FA`, light ink `#241F2A`, crimson accent `#AD1D38`; dark paper `#201A24`, dark ink `#F8EDF1`, softened red accent `#FF91A5`. The accent-on-paper pairs measure approximately 6.54:1 and 7.97:1; verify all actual text and interactive state pairs after token selection. Derive semantic roles (canvas, text, muted text, link, border, focus). Show active state with a marker and accessible state, not color alone. Use shared tokens for color, type, spacing, sizing, focus, borders/elevation, and motion. Render `/dsgn` examples with the production styles and values; copy the grouped token-browser idea from Atlassian, not its visual identity.

```text
Wide                                  Narrow
+--------------+-----------------+    +-----------------------+
| Theme / lang | Name and role   |    | Theme / lang / Section|
|              | Profile         |    +-----------------------+
| Current (-90)| Experience      |    | Name, role, profile   |
|              | Education       |    | Experience, etc.      |
|              | ...             |    | Footer                |
+--------------+-----------------+    +-----------------------+
               | Footer          |
               +-----------------+
```

Use a native language select with the Lucide Languages glyph. Selecting a locale navigates to its static page and preserves the current fragment; a no-script fallback offers direct locale links. The circular theme button uses Monitor, Sun, or Moon and cycles System → Light → Dark → System; accessible naming gives the current mode and next action. The desktop rail sizes to its controls plus padding, with no fixed column width. Its pill-shaped language selector and single localized current-section label read bottom-to-top (−90 degrees), using sideways writing mode. The theme button stays upright and shares the selector’s rounded treatment and tinted fill. On narrow screens the controls and current-section text stay horizontal. Do not render an “On this page” title, section list, or mobile disclosure. Use meaningful section IDs shared across locales, native anchors and a skip link. Enhance current-section tracking progressively; scrolling alone must not move focus or clutter history. The controls stay usable with a keyboard, text zoom, and either color scheme. Use CSS for the system default and account for explicit preference before paint; persistence failure must not block reading. WCAG **2.2 AA** is the release requirement for both the CV and `/dsgn`, with manual keyboard, reflow, focus, screen-reader, both-theme contrast, and reduced-motion checks plus automation. The owner reviewed the wide and narrow design direction before layout implementation. Only approved motion beyond anchor scrolling is in scope; discuss purpose, trigger, and the static alternative before launch. Do not hide CV content pending an animation.

### 4. Keep module boundaries and checks small

Document the intended dependency direction in the standard `AGENTS.md` filename (the brief says `AGENDS.md`). Use short, descriptive modules: route shells compose CV components or the design reference; CV sections receive approved data and localized labels; shared tokens do not import application code; browser hooks do not own content; build-time and browser entry points share the route and content model. Reuse existing tooling where it fits.

```text
static build + browser entry
  -> route shells -> CV components OR design reference
  -> shared route/locale model and approved content
CV + design reference -> shared style tokens
```

Colocate unit tests for behavior and pure rules, and lock down architecture with import boundaries and a failing check in CI. Prefer names and shared semantic constants to magic values, and narrow readable functions to duplicated logic or code smells. Run Oxlint, deterministic formatting/spacing checks, TypeScript, Vitest, architecture checks, and static build verification on pull requests. Record browser smoke and manual accessibility verification alongside automation; automated scans alone do not establish conformance.

## Risks / Trade-offs

- Existing content was public → Remove disallowed details from every new deliverable, but do not claim historical copies, mirrors, or old artifacts are erased. Avoid linking to an old preview containing the removed information.
- Static output increases pages and build work → Three locales and one reference remain small; test link/metadata consistency and hydration rather than introducing a server.
- Layout shifts or sidebar collisions → Validate narrow reflow, zoom, long localized headings, anchor offsets, and focus visibility.
- The existing `main` workflow deploys on merge → Put a verified publication gate in place before merging intermediate work that must not go live. Prefer an explicit first production release approval rather than relying on DNS being absent.
- Pages, DNS and HTTPS need external access → An owner with the required access must approve the cutover, verify domain ownership, configure the Pages custom domain and DNS, and confirm HTTPS and direct routes. Do not assume access or live status from local files.

## Migration Plan

1. Before changing app code, verify the current remote refs and preserve pre-renewal `main` on the agreed `legacy-pre-renewal` branch. Leave divergent `origin/legacy` untouched. Update `main` through short-lived PRs, not reset or force-push; use small Conventional Commits and an owner-approved SemVer release tag.
2. Protect the existing production release while reviewing content and shipping development increments. Validate the built Pages artifact before any DNS or production cutover.
3. With approval, verify domain ownership, configure `cv.ernani.wiki` in Pages and a subdomain CNAME to the GitHub Pages host, verify DNS and the issued certificate, enforce HTTPS, and smoke-test the root, locales, `/dsgn`, and their assets.
4. If release checks fail after publication, restore a verified prior artifact or revert through a PR and redeploy. Keep the custom-domain settings unless they caused the incident; do not restore disallowed information as a side effect. Agree a rollback artifact without the removed information before approving cutover, or suspend the site if no suitable artifact is available.

## Open Questions

The following details are deliberately deferred; none changes the core feature set or task order. Update the relevant artifact when a choice is made and do not cross the corresponding review gate without approval:

- **Motion:** Before deployment, interview the owner about which interaction, if any, deserves animation and agree on its reduced-motion alternative. No decorative motion is assumed approved.
- **Launch:** Confirm the initial release version, access to Pages and DNS settings, and a safe rollback artifact before authorizing production deployment. Intermediate PRs must not publish the renewal; document and test the release gate before merging feature work.
