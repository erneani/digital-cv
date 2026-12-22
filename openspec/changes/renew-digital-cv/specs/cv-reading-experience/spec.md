# CV Reading Experience

## Purpose

Let recruiters skim and navigate a single-column CV comfortably on different devices and with different input and display preferences.

## ADDED Requirements

### Requirement: Responsive single-column CV
The CV SHALL display approved sections vertically in one reading column. A wide-screen rail SHALL size to its controls plus padding, not a fixed column width. It SHALL show a rounded language selector and one centered current-section label, both rotated −90 degrees, plus an upright circular theme button. On narrow screens, the controls and current section SHALL appear horizontally in a compact top bar. Neither layout SHALL list all sections.

#### Scenario: Visitor uses a narrow viewport
- **WHEN** the viewport narrows to 320 CSS pixels
- **THEN** the CV reflows without horizontal page scrolling and the language and theme controls remain visible.
- **AND** the bar shows only the localized current section and contains no section disclosure.

### Requirement: Web CV without a print or export action
The renewed CV SHALL NOT offer an app-provided print or PDF export control. Visitors can still use their browser’s own Print command.

#### Scenario: A recruiter opens the CV controls
- **WHEN** a recruiter opens the CV in any supported language or viewport
- **THEN** the site shows no print or PDF export action.

### Requirement: Stable section anchors and current section status
The CV SHALL provide stable section anchors and indicate the current section without relying on color alone. Activating an anchor SHALL support smooth scrolling except when reduced motion is requested. The destination SHALL remain visible and keyboard navigable.

#### Scenario: Visitor follows a section link
- **WHEN** a visitor activates a section link or opens a valid section URL
- **THEN** the requested section is visible, the current-section label reflects it, and further keyboard navigation can continue from the section.

#### Scenario: Visitor prefers reduced motion
- **WHEN** a visitor requests reduced motion and activates a section link
- **THEN** navigation reaches the same section without animated scrolling or other nonessential motion.

### Requirement: Language selection
A native select with a decorative Lucide Languages icon SHALL let visitors choose Brazilian Portuguese, English, or Spanish. The selected language SHALL apply to the visible CV, controls, and document language. A direct link to a localized CV SHALL honor the URL language rather than override it with a saved preference.

#### Scenario: Visitor selects Spanish from a localized CV
- **WHEN** the visitor selects Spanish
- **THEN** the CV, controls, and document language are Spanish and the resulting URL can be shared to open that language directly.

### Requirement: Theme selection
The CV and design reference SHALL follow the system color preference by default. A round icon button SHALL cycle through System, Light, and Dark. Its accessible name SHALL identify the current mode and next action. Explicit choices SHALL persist across visits where storage is available.

#### Scenario: Visitor returns to system theme
- **WHEN** a visitor selects the system option and their OS preference changes
- **THEN** both pages follow the new preference without requiring another manual choice.

### Requirement: Accessible presentation and attribution
The CV and its controls SHALL meet applicable WCAG 2.2 Level AA criteria. Color accents SHALL be selective, meet applicable contrast requirements, and not be the only way to convey information. The footer SHALL display “Made with 🧠, 🤖, and ❤️ by Ernani.” with an accessible link to `https://github.com/erneani`.

#### Scenario: Visitor navigates without a pointer
- **WHEN** the visitor navigates by keyboard in either theme
- **THEN** the navigation and controls are operable, their focus is visible and unobscured, and the footer link is understandable without interpreting the emojis.
