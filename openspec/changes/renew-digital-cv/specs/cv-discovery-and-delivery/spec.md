# CV Discovery and Delivery

## Purpose

Make the public CV discoverable and shareable in every supported language, and reliably deliver it from Ernani’s custom domain.

## ADDED Requirements

### Requirement: Crawlable localized CVs
The CV SHALL serve English at `/` by default, with stable, indexable CV URLs at `/en/`, `/pt-br/`, and `/es/`. The initial HTML for each localized URL SHALL include meaningful localized CV content, document language, a descriptive title and description, a canonical link, and reciprocal alternate-language links. The production sitemap SHALL include canonical CV URLs.

#### Scenario: A visitor opens the homepage
- **WHEN** a visitor opens `/`, regardless of their browser language or previously selected locale
- **THEN** the initial response contains the English CV without automatically redirecting to another locale.

#### Scenario: Crawler fetches the CV without running scripts
- **WHEN** a crawler requests each localized CV URL over HTTPS without executing JavaScript
- **THEN** the response directly exposes the localized name, role and approved CV sections plus valid metadata and alternate links to the other supported locales.

#### Scenario: A recruiter shares a localized URL
- **WHEN** another person opens the shared URL directly
- **THEN** they receive a successful response in the intended language without needing a browser preference or an SPA fallback.

### Requirement: Verified custom-domain release
GitHub Actions SHALL publish the CV to GitHub Pages only after repository quality checks pass. The production CV SHALL be served at `https://cv.ernani.wiki`, including direct entry to localized pages and `/dsgn`, with public assets loading and HTTPS enforced.

#### Scenario: A release passes checks
- **WHEN** an approved release runs from `main` and its checks succeed
- **THEN** the root, each locale, `/dsgn`, and their assets can be fetched from the custom domain, and HTTP requests are upgraded to HTTPS.

#### Scenario: Checks fail
- **WHEN** lint, formatting, tests, architecture checks, or production build verification fail
- **THEN** no failing artifact replaces the last successful production deployment.
