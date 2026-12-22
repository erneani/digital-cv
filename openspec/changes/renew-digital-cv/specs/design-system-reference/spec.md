# Design System Reference

## Purpose

Give contributors and readers a concise, human-readable reference for the visual and interaction rules that the CV actually uses.

## ADDED Requirements

### Requirement: Directly accessible token reference
The site SHALL serve a one-page design system at `/dsgn`. It SHALL document color, typography, spacing and layout, borders and elevation, focus and interactive states, and motion and reduced motion. Token entries SHALL show names, values, and guidance about where to use them.

#### Scenario: Contributor opens the reference directly
- **WHEN** a contributor opens or refreshes `/dsgn`
- **THEN** the page loads without first visiting the CV and provides labeled groups, live examples, and usage guidance for the visual system.

### Requirement: Reference reflects the production design
The reference SHALL demonstrate the tokens and states used by the CV rather than maintain independent copies of their values. The reference SHALL be usable by keyboard and meet the same applicable accessibility standard as the CV.

#### Scenario: Reader compares design examples in both themes
- **WHEN** the reader switches between light and dark
- **THEN** the reference shows the active theme’s actual token values and previews, and interactive examples remain legible and operable in both themes.
