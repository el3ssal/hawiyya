# Changelog

All notable changes to Hawiyya are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Fixed
- Check-digit remainder 0/1 mismatch is now presented as an explicit
  warning (undocumented edge case) in the analyzer, caliper, check card,
  math proof and compare views, instead of error wording/red styling.
  The strict CSP (`default-src 'none'`, inline script/style only, data:
  fonts/images, `connect-src 'none'`) was verified already present;
  `tests/check-digit.test.mjs` locks both behaviors in.
- Arabic heading text no longer clips on selection (line-height contains glyph ink).
- Compare inputs gained labels and privacy attributes; history chips no longer carry full IDs in the DOM; stored history is validated on load; CSP meta enforces zero network requests; footer links to the repo.

## [1.0.0] - 2026-12-21

### Added
- Initial public release.
- Analyzer: 14-digit anatomy, Gregorian + Hijri birth dates, exact age, next-birthday countdown, check-digit math proof.
- Compare two IDs with the exact day gap and a detailed table.
- PNG summary card studio (light/dark, wide/square, hide last 5 digits).
- Guide: 27 governorate codes + 88, search and region filters, myths vs facts, card diagram and serial explanation.
- Bilingual Arabic (default, RTL) / English (LTR), light theme default with dark OLED option.
- 100% local: embedded fonts, zero network requests, offline-ready single file.
- Privacy: fully fictional demo IDs, search history opt-in and off by default with full masking.
