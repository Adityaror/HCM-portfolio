# Roadmap: UI 2 Simple Hero Design (UI 1 Style)

## Completed:
- [x] **Simplified Hero Architecture ([MedEliteHero.jsx](file:///c:/Projects/HCM%20Final/src/components/ui2/MedEliteHero.jsx))**
  - Removed the clunky right-side mockup card with fake buttons ("Pause metrics", "Case details", "218 Verified Inpatient...") that crowded the screen.
  - Sourced real agency studio backdrop (`hcm_agency_hero.jpg`) with a smooth gradient fade on the left (`bg-gradient-to-r from-white via-white/95 to-transparent`) like UI 1.
  - Increased top padding (`pt-36 sm:pt-44 lg:pt-48`) so the hero content and eyebrow badge have plenty of breathing room below the floating navbar without any overlap.
  - Kept pure logo colors: Logo Blue (`#072a46`) and Logo Yellow (`#fbe70a`).
  - Added clean luxury brand overline tags: `Doctor SEO`, `Targeted Ads`, `90s WhatsApp CRM`, `Verified OPDs`.
  - Maintained bold call-to-action buttons: `Book Hospital Strategy Call →` and `View Hospital Case Studies`.
  - Maintained 5.0 Google ratings and 48+ hospital partner badges.

## Verification:
- `oxlint`: 0 warnings, 0 errors across all 45 files in `src/`.
