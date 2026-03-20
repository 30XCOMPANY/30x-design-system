# app/
> L2 | Parent: /CLAUDE.md

## Members
layout.tsx:       Root layout, Geist font, ThemeProvider (next-themes), dark mode support
page.tsx:         Home page, nav bar with AuthButton, Hero, tutorial steps, footer
globals.css:      Tailwind directives + CSS variable design tokens (light/dark)
favicon.ico:      App favicon
opengraph-image.png: OG image for social sharing
twitter-image.png: Twitter card image

## Subdirectories
auth/             - Authentication flows (login, sign-up, forgot-password, confirm, error, update-password)
design-system/    - Design System showcase page with sidebar nav, atom + fragment live demos (_sections/)
protected/        - Auth-gated pages with shared nav layout

[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
