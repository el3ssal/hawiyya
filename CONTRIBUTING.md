# Contributing

Thanks for your interest in Hawiyya!

## Ground rules

- **Never** include a real national ID anywhere — issues, screenshots, tests, or commits. Use the fictional demo numbers (serial `000x`).
- The app is a single self-contained file (`docs/index.html`) with zero dependencies and zero network requests. Keep it that way: no CDNs, no external fonts, no analytics.
- Arabic is the default language with full RTL; English must mirror it fully (LTR), including the PNG card.
- Light theme is the default; dark OLED is optional.
- Privacy is the core feature: history stays opt-in and off by default, demo data stays fictional.

## Making changes

1. Fork and create a branch.
2. Edit `docs/index.html` directly — there is no build step.
3. Test in a browser: Arabic + English, light + dark, mobile (320px) + desktop, all four workspaces (Analyzer, Compare, PNG Card, Guide).
4. Open a pull request describing what changed and how you tested it.
