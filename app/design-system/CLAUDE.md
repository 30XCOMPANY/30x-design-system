# design-system/
> L2 | Parent: /app/CLAUDE.md

Design System documentation site — multi-page docs with sidebar navigation,
landing page, and per-component detail pages with source code + install commands.

## Members
layout.tsx:          Shared layout — SidebarNav + scrollable main content area
page.tsx:            Landing page — hero, 4 category cards, full component grid

## Subdirectories
[slug]/            - Dynamic per-component pages (80 routes): install cmd, source, dependencies, prev/next nav
_components/       - Client UI components: sidebar-nav, code-block, install-command
_data/             - Static data: ComponentMeta registry (80 items), helpers, tier metadata
_sections/         - Legacy showcase sections (atoms.tsx, atoms-enhanced.tsx, fragments.tsx, blocks.tsx)

[PROTOCOL]: Update this header on change, then check CLAUDE.md
