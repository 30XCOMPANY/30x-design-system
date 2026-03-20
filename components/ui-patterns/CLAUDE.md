# ui-patterns/
> L2 | Parent: /components/CLAUDE.md

Supabase Design System fragment components -- higher-level composites
built on top of shadcn/ui atoms in `../ui/`.

## Members

info-tooltip/index.tsx:       InfoTooltip -- info icon + tooltip wrapper
status-codes/index.tsx:       StatusCode -- HTTP status code pill with method label
empty-state/index.tsx:        EmptyStatePresentational -- empty state placeholder
page-container/index.tsx:     PageContainer -- page width container with size variants
admonition/index.tsx:         Admonition -- callout/notice with type variants
page-header/index.tsx:        Compound page header (PageHeader, PageHeaderTitle, etc.)
page-section/index.tsx:       Compound page section (PageSection, PageSectionTitle, etc.)
inner-side-menu/index.tsx:    Collapsible side menu with search/sort/empty states
table-of-contents/index.tsx:  Scroll-aware anchor TOC with IntersectionObserver
error-display/index.tsx:      ErrorDisplay -- error card with troubleshooting
metric-card/index.tsx:        MetricCard compound -- metric display card with sparkline, header supports href (anchor) + icon slot
form-item-layout/index.tsx:   FormItemLayout -- unified form field wrapper (label, description, horizontal/vertical)
data-input/index.tsx:         DataInput -- read-only input with copy + reveal/mask toggle
confirmation-modal/index.tsx: ConfirmationModal -- confirm/cancel dialog with variant styling
text-confirm-dialog/index.tsx: TextConfirmDialog -- high-risk action guard requiring typed text match
multi-select/index.tsx:       MultiSelector compound -- multi-select with badges, search, creatable, controlled open, inline-combobox mode, variable-width content
filter-bar/                   FilterBar -- advanced multi-condition filter bar (4-file submodule: types, add-filter-popover, filter-badge, index orchestrator). Supports async options, rich value types, custom components, recursive groups, actions slot
assistant-chat/index.tsx:     AssistantChatForm + AssistantCommandPopover -- AI chat input with slash-commands
logs-bar-chart/index.tsx:     LogsBarChart -- stacked bar chart (ok/warning/error) via recharts

[PROTOCOL]: Update this header on change, then check CLAUDE.md
