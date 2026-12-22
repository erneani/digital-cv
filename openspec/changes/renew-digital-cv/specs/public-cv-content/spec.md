# Public CV Content

## Purpose

Help recruiters understand Ernani’s frontend specialty and full-cycle engineering experience using owner-approved, public-safe content.

## ADDED Requirements

### Requirement: Clear professional positioning
The public profile SHALL identify Ernani as a Senior Software Engineer specializing in frontend and explicitly state that he works across the full software development lifecycle.

#### Scenario: Recruiter opens any locale
- **WHEN** a recruiter opens the CV in Brazilian Portuguese, English, or Spanish
- **THEN** the first profile block prominently states the senior title and frontend specialty and describes work across the full lifecycle in that language.

### Requirement: Approved public contact information
The CV SHALL publish only the approved contact fields: email, city/country, GitHub, and LinkedIn. The published CV and its generated artifacts SHALL NOT contain the previous phone number.

#### Scenario: Recruiter uses contact information
- **WHEN** a recruiter reads the profile in any supported language
- **THEN** the existing approved email, city/country, and GitHub are available, and the LinkedIn link points to `https://www.linkedin.com/in/vinicius-ernani/`.

#### Scenario: Release artifact is inspected
- **WHEN** the rendered pages, generated metadata, and public build assets are inspected
- **THEN** the previous phone number is absent, including alternate locale and formatting variants.

### Requirement: Owner-approved publication
Each CV section and factual claim SHALL be checked with the owner before publication. Locales SHALL agree on facts and publication scope, with naturally localized prose. Unapproved entries and placeholders SHALL be absent, and empty sections SHALL NOT be shown or linked in navigation.

#### Scenario: Mercado Libre ownership is described safely
- **WHEN** the approved Mercado Libre accomplishment is published
- **THEN** it credits Ernani for leading development from design through initial implementation, building the first version, and aligning key technical decisions with the tech lead.
- **AND** it does not disclose the service’s internal details, rollout, or results.

#### Scenario: The renewed CV omits legacy sections
- **WHEN** a recruiter reads the CV in any supported locale
- **THEN** spoken-language proficiency, interests, community, and projects do not appear as sections or navigation items.

#### Scenario: An existing item is not approved
- **WHEN** a section or entry lacks approved public copy
- **THEN** it is absent from each locale’s public output, including the placeholder for community contributions unless replaced with approved content.
