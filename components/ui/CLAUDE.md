# components/ui/
> L2 | Parent: components/CLAUDE.md

shadcn/ui primitives (new-york style) + custom composition atoms.
All components use `cn()` from `@/lib/utils` for class merging.

## Members — shadcn/ui primitives
accordion.tsx:          Collapsible section list (Radix)
alert-dialog.tsx:       Modal confirmation dialog (Radix)
alert.tsx:              Inline alert banner
aspect-ratio.tsx:       Fixed aspect-ratio container (Radix)
avatar.tsx:             User avatar with fallback (Radix)
badge.tsx:              Status/label badge with variants (cva) — default/secondary/destructive/warning/success/outline
breadcrumb.tsx:         Navigation breadcrumb trail
button.tsx:             Button with variant/size system (cva), loading/icon/iconRight props, warning variant, exports buttonVariants
calendar.tsx:           Date calendar grid (react-day-picker), exports Calendar + CalendarDayButton
card.tsx:               Content card container
carousel.tsx:           Horizontal carousel (embla-carousel)
checkbox.tsx:           Checkbox input (Radix)
collapsible.tsx:        Collapsible panel (Radix)
command.tsx:            Command palette / combobox (cmdk)
context-menu.tsx:       Right-click context menu (Radix)
dialog.tsx:             Modal dialog (Radix), exports DialogSection + DialogSectionSeparator
drawer.tsx:             Bottom/side drawer (vaul)
dropdown-menu.tsx:      Dropdown menu (Radix)
form.tsx:               Form primitives with react-hook-form + zod
hover-card.tsx:         Hover-triggered info card (Radix)
input-otp.tsx:          One-time-password input (input-otp)
input.tsx:              Text input
label.tsx:              Form label (Radix)
menubar.tsx:            Horizontal menu bar (Radix)
navigation-menu.tsx:    Navigation menu (Radix)
pagination.tsx:         Page navigation controls
popover.tsx:            Click-triggered popover (Radix)
progress.tsx:           Progress bar (Radix)
radio-group.tsx:        Radio button group (Radix)
resizable.tsx:          Resizable panels (react-resizable-panels)
scroll-area.tsx:        Custom scrollbar area (Radix)
select.tsx:             Select dropdown (Radix)
separator.tsx:          Visual separator (Radix)
sheet.tsx:              Slide-out panel (Radix Dialog)
sidebar.tsx:            App sidebar layout
skeleton.tsx:           Loading skeleton placeholder
slider.tsx:             Range slider (Radix)
sonner.tsx:             Toast notifications (sonner)
switch.tsx:             Toggle switch (Radix)
table.tsx:              HTML table primitives
tabs.tsx:               Tab navigation (Radix)
textarea.tsx:           Multi-line text input
toggle-group.tsx:       Toggle button group (Radix)
toggle.tsx:             Toggle button (Radix)
tooltip.tsx:            Hover tooltip (Radix)

## Members — custom atoms
date-picker.tsx:           DatePicker + DateRangePicker, composes Popover + Calendar + Button
expanding-textarea.tsx:    Auto-growing textarea, adjusts height via scrollHeight
field.tsx:                 10 composable form field primitives (FieldSet/Group/Label/Error etc.)
mermaid.tsx:               Mermaid diagram renderer, dynamic import for SSR safety
nav-menu.tsx:              Horizontal underline tab navigation (NavMenu + NavMenuItem)
radio-group-card.tsx:      Card-style radio group (Radix), ring highlight on selection
radio-group-stacked.tsx:   Vertical stacked radio with label + description (Radix)
tree-view.tsx:             TreeView + TreeViewItem, wraps react-accessible-treeview

[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
