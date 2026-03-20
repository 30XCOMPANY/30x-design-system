/**
 * [INPUT]: design-system/_sections/atoms, design-system/_sections/atoms-enhanced,
 *          design-system/_sections/fragments, design-system/_sections/blocks
 * [OUTPUT]: /design-system page — full DS showcase
 * [POS]: app/design-system entry, renders atom + enhanced atom + fragment + block demos with sidebar nav
 * [PROTOCOL]: Update this header on change, then check CLAUDE.md
 */
import { Suspense } from "react";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { AtomShowcase } from "./_sections/atoms";
import { AtomShowcaseEnhanced } from "./_sections/atoms-enhanced";
import { FragmentShowcase } from "./_sections/fragments";
import { BlockShowcase } from "./_sections/blocks";

/* ------------------------------------------------------------------ */
/*  Sidebar navigation items                                           */
/* ------------------------------------------------------------------ */

const atomItems = [
  "Button", "Badge", "Input", "Textarea", "Expanding Textarea", "Label",
  "Checkbox", "Switch", "Select", "Radio Group", "Radio Group Card",
  "Radio Group Stacked", "Slider", "Toggle", "Toggle Group", "Avatar",
  "Card", "Accordion", "Alert", "Alert Dialog", "Dialog", "Sheet",
  "Drawer", "Dropdown Menu", "Tabs", "Tooltip", "Progress", "Skeleton",
  "Calendar", "Date Picker", "Nav Menu", "Field", "Tree View",
  "Breadcrumb", "Pagination",
];

const enhancedAtomItems = [
  "Button Warning", "Button Loading", "Button Icon",
  "Badge Warning + Success", "Dialog Sections",
];

const fragmentItems = [
  "Admonition", "Info Tooltip", "Status Codes", "Empty State",
  "Error Display", "Page Container", "Page Header", "Page Section",
  "Inner Side Menu", "Table of Contents", "Metric Card", "Logs Bar Chart",
  "Form Item Layout", "Data Input", "Confirmation Modal",
  "Text Confirm Dialog", "Multi Select", "Filter Bar", "Assistant Chat",
  "Multi Select Inline Combobox", "Metric Card Enhanced", "Filter Bar Enhanced",
];

const blockItems = [
  "Social Auth", "Dropzone", "Current User Avatar",
  "Realtime Cursor", "Realtime Avatar Stack", "Realtime Chat",
  "Infinite Query",
];

function slugify(name: string) {
  return name.toLowerCase().replace(/\s+/g, "-");
}

/* ------------------------------------------------------------------ */
/*  Sidebar                                                            */
/* ------------------------------------------------------------------ */

function Sidebar() {
  return (
    <aside className="hidden lg:block fixed top-0 left-0 w-56 h-screen overflow-y-auto border-r bg-background py-6 px-4 text-sm">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-semibold text-base">Design System</h1>
        <ThemeSwitcher />
      </div>

      <div className="mb-4">
        <h2 className="font-medium text-xs uppercase tracking-wider text-muted-foreground mb-2">
          Atoms
        </h2>
        <nav className="flex flex-col gap-0.5">
          {atomItems.map((name) => (
            <a
              key={name}
              href={`#${slugify(name)}`}
              className="px-2 py-1 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
            >
              {name}
            </a>
          ))}
        </nav>
      </div>

      <div className="mb-4">
        <h2 className="font-medium text-xs uppercase tracking-wider text-muted-foreground mb-2">
          Enhanced Atoms
        </h2>
        <nav className="flex flex-col gap-0.5">
          {enhancedAtomItems.map((name) => (
            <a
              key={name}
              href={`#${slugify(name)}`}
              className="px-2 py-1 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
            >
              {name}
            </a>
          ))}
        </nav>
      </div>

      <div className="mb-4">
        <h2 className="font-medium text-xs uppercase tracking-wider text-muted-foreground mb-2">
          Fragments
        </h2>
        <nav className="flex flex-col gap-0.5">
          {fragmentItems.map((name) => (
            <a
              key={name}
              href={`#${slugify(name)}`}
              className="px-2 py-1 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
            >
              {name}
            </a>
          ))}
        </nav>
      </div>

      <div>
        <h2 className="font-medium text-xs uppercase tracking-wider text-muted-foreground mb-2">
          Blocks
        </h2>
        <nav className="flex flex-col gap-0.5">
          {blockItems.map((name) => (
            <a
              key={name}
              href={`#${slugify(name)}`}
              className="px-2 py-1 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
            >
              {name}
            </a>
          ))}
        </nav>
      </div>
    </aside>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function DesignSystemPage() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 lg:ml-56 py-10 px-6 md:px-10">
        <div className="max-w-4xl mx-auto">
          <header className="mb-12">
            <h1 className="text-3xl font-bold tracking-tight">Design System</h1>
            <p className="text-muted-foreground mt-2">
              53 atom components + 19 fragment components + 7 blocks.
              Built on shadcn/ui, Radix, and Tailwind CSS v4.
            </p>
          </header>

          <section className="mb-16">
            <h2 className="text-xl font-semibold mb-6 pb-2 border-b">
              Atom Components
            </h2>
            <div className="flex flex-col gap-10">
              <Suspense fallback={<p className="text-muted-foreground">Loading atoms...</p>}>
                <AtomShowcase />
              </Suspense>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="text-xl font-semibold mb-6 pb-2 border-b">
              Enhanced Atoms
            </h2>
            <div className="flex flex-col gap-10">
              <Suspense fallback={<p className="text-muted-foreground">Loading enhanced atoms...</p>}>
                <AtomShowcaseEnhanced />
              </Suspense>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="text-xl font-semibold mb-6 pb-2 border-b">
              Fragment Components
            </h2>
            <div className="flex flex-col gap-10">
              <Suspense fallback={<p className="text-muted-foreground">Loading fragments...</p>}>
                <FragmentShowcase />
              </Suspense>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-6 pb-2 border-b">
              Block Components
            </h2>
            <div className="flex flex-col gap-10">
              <Suspense fallback={<p className="text-muted-foreground">Loading blocks...</p>}>
                <BlockShowcase />
              </Suspense>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
