/**
 * [INPUT]: None (static data module)
 * [OUTPUT]: ComponentMeta type, components registry, getComponent(), getComponentsByTier(), getInstallCmd()
 * [POS]: app/design-system/_data — single source of truth for all 80 DS component metadata
 * [PROTOCOL]: Update this header on change, then check CLAUDE.md
 */

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export interface ComponentMeta {
  name: string;
  title: string;
  description: string;
  tier: "atom" | "fragment" | "block" | "hook";
  dependencies?: string[];
}

/* ------------------------------------------------------------------ */
/*  Registry URL                                                       */
/* ------------------------------------------------------------------ */

const REGISTRY_URL = "https://ds.30x.company/r";

/* ------------------------------------------------------------------ */
/*  Component catalogue                                                */
/* ------------------------------------------------------------------ */

export const components: ComponentMeta[] = [
  /* ---------- Atoms ---------- */
  { name: "accordion", title: "Accordion", description: "Vertically stacked set of interactive headings that reveal content.", tier: "atom" },
  { name: "alert", title: "Alert", description: "Displays a callout for important information.", tier: "atom" },
  { name: "alert-dialog", title: "Alert Dialog", description: "Modal dialog that interrupts the user for a critical action.", tier: "atom" },
  { name: "aspect-ratio", title: "Aspect Ratio", description: "Displays content within a desired aspect ratio.", tier: "atom" },
  { name: "avatar", title: "Avatar", description: "Image element with fallback for user representation.", tier: "atom" },
  { name: "badge", title: "Badge", description: "Compact label for status, category, or count.", tier: "atom" },
  { name: "breadcrumb", title: "Breadcrumb", description: "Navigation aid showing the current page location.", tier: "atom" },
  { name: "button", title: "Button", description: "Interactive element that triggers an action.", tier: "atom" },
  { name: "calendar", title: "Calendar", description: "Date selection component based on react-day-picker.", tier: "atom" },
  { name: "card", title: "Card", description: "Container for grouping related content and actions.", tier: "atom" },
  { name: "carousel", title: "Carousel", description: "Horizontal scrollable content viewer with navigation.", tier: "atom" },
  { name: "checkbox", title: "Checkbox", description: "Control for toggling a boolean value.", tier: "atom" },
  { name: "collapsible", title: "Collapsible", description: "Expand/collapse content section.", tier: "atom" },
  { name: "command", title: "Command", description: "Fast, composable command palette.", tier: "atom" },
  { name: "context-menu", title: "Context Menu", description: "Right-click context menu overlay.", tier: "atom" },
  { name: "date-picker", title: "Date Picker", description: "Calendar-based date selection with popover.", tier: "atom" },
  { name: "dialog", title: "Dialog", description: "Modal overlay for focused interactions.", tier: "atom" },
  { name: "drawer", title: "Drawer", description: "Slide-in panel from screen edge.", tier: "atom" },
  { name: "dropdown-menu", title: "Dropdown Menu", description: "Menu triggered by a button press.", tier: "atom" },
  { name: "expanding-textarea", title: "Expanding Textarea", description: "Textarea that auto-grows with content.", tier: "atom" },
  { name: "field", title: "Field", description: "Form field wrapper with label, description, and error.", tier: "atom" },
  { name: "form", title: "Form", description: "React Hook Form integration with validation.", tier: "atom" },
  { name: "hover-card", title: "Hover Card", description: "Card that appears on hover for previews.", tier: "atom" },
  { name: "input", title: "Input", description: "Single-line text input field.", tier: "atom" },
  { name: "input-otp", title: "Input OTP", description: "One-time password input with individual character slots.", tier: "atom" },
  { name: "label", title: "Label", description: "Accessible label for form controls.", tier: "atom" },
  { name: "menubar", title: "Menubar", description: "Horizontal menu bar with dropdown submenus.", tier: "atom" },
  { name: "mermaid", title: "Mermaid", description: "Renders Mermaid diagrams from text definitions.", tier: "atom" },
  { name: "nav-menu", title: "Nav Menu", description: "Application-level navigation menu.", tier: "atom" },
  { name: "navigation-menu", title: "Navigation Menu", description: "Site-wide navigation with mega-menu support.", tier: "atom" },
  { name: "pagination", title: "Pagination", description: "Page navigation controls.", tier: "atom" },
  { name: "popover", title: "Popover", description: "Floating content panel triggered by a button.", tier: "atom" },
  { name: "progress", title: "Progress", description: "Visual indicator of completion percentage.", tier: "atom" },
  { name: "radio-group", title: "Radio Group", description: "Mutually exclusive option selection.", tier: "atom" },
  { name: "radio-group-card", title: "Radio Group Card", description: "Card-style radio selection.", tier: "atom" },
  { name: "radio-group-stacked", title: "Radio Group Stacked", description: "Stacked vertical radio selection.", tier: "atom" },
  { name: "resizable", title: "Resizable", description: "Resizable split pane layout.", tier: "atom" },
  { name: "scroll-area", title: "Scroll Area", description: "Custom scrollbar container.", tier: "atom" },
  { name: "select", title: "Select", description: "Dropdown selection from a list of options.", tier: "atom" },
  { name: "separator", title: "Separator", description: "Visual divider between content sections.", tier: "atom" },
  { name: "sheet", title: "Sheet", description: "Slide-out panel overlay from any edge.", tier: "atom" },
  { name: "sidebar", title: "Sidebar", description: "Collapsible application sidebar navigation.", tier: "atom" },
  { name: "skeleton", title: "Skeleton", description: "Placeholder loading indicator.", tier: "atom" },
  { name: "slider", title: "Slider", description: "Range input for selecting a numeric value.", tier: "atom" },
  { name: "sonner", title: "Sonner", description: "Toast notification system.", tier: "atom" },
  { name: "switch", title: "Switch", description: "Toggle switch for boolean settings.", tier: "atom" },
  { name: "table", title: "Table", description: "Data table with header, body, and footer.", tier: "atom" },
  { name: "tabs", title: "Tabs", description: "Tabbed content navigation.", tier: "atom" },
  { name: "textarea", title: "Textarea", description: "Multi-line text input.", tier: "atom" },
  { name: "toggle", title: "Toggle", description: "Two-state toggle button.", tier: "atom" },
  { name: "toggle-group", title: "Toggle Group", description: "Group of toggle buttons with single/multi select.", tier: "atom" },
  { name: "tooltip", title: "Tooltip", description: "Popup hint on hover or focus.", tier: "atom" },
  { name: "tree-view", title: "Tree View", description: "Hierarchical tree structure with expand/collapse.", tier: "atom" },

  /* ---------- Fragments ---------- */
  { name: "admonition", title: "Admonition", description: "Callout box for tips, warnings, and notes.", tier: "fragment" },
  { name: "assistant-chat", title: "Assistant Chat", description: "AI chat interface with message bubbles and input.", tier: "fragment" },
  { name: "confirmation-modal", title: "Confirmation Modal", description: "Dialog for confirming destructive actions.", tier: "fragment" },
  { name: "data-input", title: "Data Input", description: "Key-value data entry with dynamic rows.", tier: "fragment" },
  { name: "empty-state", title: "Empty State", description: "Placeholder for empty content areas.", tier: "fragment" },
  { name: "error-display", title: "Error Display", description: "Formatted error message presentation.", tier: "fragment" },
  { name: "filter-bar", title: "Filter Bar", description: "Composable filter controls with add/remove.", tier: "fragment" },
  { name: "form-item-layout", title: "Form Item Layout", description: "Standardized layout for form fields.", tier: "fragment" },
  { name: "info-tooltip", title: "Info Tooltip", description: "Icon-triggered informational tooltip.", tier: "fragment" },
  { name: "inner-side-menu", title: "Inner Side Menu", description: "Collapsible nested sidebar navigation.", tier: "fragment" },
  { name: "logs-bar-chart", title: "Logs Bar Chart", description: "Time-series bar chart for log visualization.", tier: "fragment" },
  { name: "metric-card", title: "Metric Card", description: "Card displaying a metric value with trend.", tier: "fragment" },
  { name: "multi-select", title: "Multi Select", description: "Multi-value selection with search and badges.", tier: "fragment" },
  { name: "page-container", title: "Page Container", description: "Standard page wrapper with max-width.", tier: "fragment" },
  { name: "page-header", title: "Page Header", description: "Page title area with breadcrumb and actions.", tier: "fragment" },
  { name: "page-section", title: "Page Section", description: "Titled content section within a page.", tier: "fragment" },
  { name: "status-codes", title: "Status Codes", description: "HTTP status code display with color coding.", tier: "fragment" },
  { name: "table-of-contents", title: "Table of Contents", description: "Auto-generated page section navigation.", tier: "fragment" },
  { name: "text-confirm-dialog", title: "Text Confirm Dialog", description: "Confirmation dialog requiring text input to proceed.", tier: "fragment" },

  /* ---------- Blocks ---------- */
  { name: "current-user-avatar", title: "Current User Avatar", description: "Avatar showing the authenticated user.", tier: "block" },
  { name: "dropzone", title: "Dropzone", description: "File upload area with drag-and-drop.", tier: "block" },
  { name: "realtime-avatar-stack", title: "Realtime Avatar Stack", description: "Live presence indicators for connected users.", tier: "block" },
  { name: "realtime-chat", title: "Realtime Chat", description: "Live chat with Supabase Realtime.", tier: "block" },
  { name: "realtime-cursor", title: "Realtime Cursor", description: "Live cursor tracking for collaborative editing.", tier: "block" },
  { name: "social-auth", title: "Social Auth", description: "OAuth provider login buttons.", tier: "block" },

  /* ---------- Hooks ---------- */
  { name: "use-infinite-query", title: "useInfiniteQuery", description: "Infinite scroll data fetching hook with Supabase.", tier: "hook" },
  { name: "use-mobile", title: "useMobile", description: "Responsive breakpoint detection hook.", tier: "hook" },
];

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

export function getComponent(slug: string): ComponentMeta | undefined {
  return components.find((c) => c.name === slug);
}

export function getComponentsByTier(tier: string): ComponentMeta[] {
  return components.filter((c) => c.tier === tier);
}

export function getInstallCmd(name: string): string {
  return `npx shadcn add ${REGISTRY_URL}/${name}.json`;
}

/* ------------------------------------------------------------------ */
/*  Tier metadata                                                      */
/* ------------------------------------------------------------------ */

export const tiers = [
  { key: "atom" as const, label: "Atoms", count: getComponentsByTier("atom").length },
  { key: "fragment" as const, label: "Fragments", count: getComponentsByTier("fragment").length },
  { key: "block" as const, label: "Blocks", count: getComponentsByTier("block").length },
  { key: "hook" as const, label: "Hooks", count: getComponentsByTier("hook").length },
] as const;
