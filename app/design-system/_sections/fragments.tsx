/**
 * [INPUT]: All 19 fragment components from @/components/ui-patterns/,
 *          Button from @/components/ui/button, Input from @/components/ui/input,
 *          TooltipProvider from @/components/ui/tooltip,
 *          lucide-react icons, React useState
 * [OUTPUT]: FragmentShowcase -- live demo gallery of all ui-patterns fragments (22 demos)
 * [POS]: app/design-system/_sections, design system showcase section for fragments
 * [PROTOCOL]: Update this header on change, then check CLAUDE.md
 */
"use client";

import * as React from "react";
import { useState } from "react";
import { Inbox, Settings, FileText, LayoutDashboard, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TooltipProvider } from "@/components/ui/tooltip";

/* ------------------------------------------------------------------ */
/*  Fragment imports                                                    */
/* ------------------------------------------------------------------ */

import { Admonition } from "@/components/ui-patterns/admonition";
import { InfoTooltip } from "@/components/ui-patterns/info-tooltip";
import { StatusCode } from "@/components/ui-patterns/status-codes";
import { EmptyStatePresentational } from "@/components/ui-patterns/empty-state";
import { ErrorDisplay } from "@/components/ui-patterns/error-display";
import { PageContainer } from "@/components/ui-patterns/page-container";
import {
  PageHeader,
  PageHeaderBreadcrumb,
  PageHeaderMeta,
  PageHeaderSummary,
  PageHeaderTitle,
  PageHeaderDescription,
  PageHeaderAside,
} from "@/components/ui-patterns/page-header";
import {
  PageSection,
  PageSectionSummary,
  PageSectionTitle,
  PageSectionDescription,
  PageSectionContent,
} from "@/components/ui-patterns/page-section";
import {
  InnerSideMenuCollapsible,
  InnerSideMenuCollapsibleTrigger,
  InnerSideMenuCollapsibleContent,
  InnerSideMenuItem,
  InnerSideBarTitle,
} from "@/components/ui-patterns/inner-side-menu";
import {
  AnchorProvider,
  Toc,
  TOCItems,
} from "@/components/ui-patterns/table-of-contents";
import {
  MetricCard,
  MetricCardHeader,
  MetricCardLabel,
  MetricCardContent,
  MetricCardValue,
  MetricCardDifferential,
  MetricCardSparkline,
} from "@/components/ui-patterns/metric-card";
import { LogsBarChart } from "@/components/ui-patterns/logs-bar-chart";
import { FormItemLayout } from "@/components/ui-patterns/form-item-layout";
import { DataInput } from "@/components/ui-patterns/data-input";
import { ConfirmationModal } from "@/components/ui-patterns/confirmation-modal";
import { TextConfirmDialog } from "@/components/ui-patterns/text-confirm-dialog";
import {
  MultiSelector,
  MultiSelectorTrigger,
  MultiSelectorContent,
  MultiSelectorList,
  MultiSelectorItem,
  MultiSelectorInput,
} from "@/components/ui-patterns/multi-select";
import {
  FilterBar,
  type FilterGroup,
} from "@/components/ui-patterns/filter-bar";
import { AssistantChatForm } from "@/components/ui-patterns/assistant-chat";

/* ------------------------------------------------------------------ */
/*  Demo data                                                          */
/* ------------------------------------------------------------------ */

const sparklineData = Array.from({ length: 20 }, (_, i) => ({
  value: Math.floor(Math.random() * 100) + 50,
  timestamp: new Date(2024, 0, i + 1).toISOString(),
}));

const logsData = Array.from({ length: 24 }, (_, i) => ({
  timestamp: `${i}:00`,
  ok_count: Math.floor(Math.random() * 100) + 50,
  error_count: Math.floor(Math.random() * 10),
  warning_count: Math.floor(Math.random() * 20),
}));

const filterProperties = [
  {
    label: "Status",
    name: "status",
    type: "string" as const,
    operators: ["is", "is not"],
    options: [
      { label: "Active", value: "active" },
      { label: "Inactive", value: "inactive" },
    ],
  },
  {
    label: "Count",
    name: "count",
    type: "number" as const,
    operators: ["equals", "greater than", "less than"],
  },
];

const tocEntries = [
  { title: "Getting Started", url: "#getting-started", depth: 2 },
  { title: "Installation", url: "#installation", depth: 3 },
  { title: "Configuration", url: "#configuration", depth: 2 },
  { title: "Advanced Usage", url: "#advanced-usage", depth: 2 },
];

/* ------------------------------------------------------------------ */
/*  DemoCard                                                           */
/* ------------------------------------------------------------------ */

function DemoCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div
      id={title.toLowerCase().replace(/\s+/g, "-")}
      className="scroll-mt-20"
    >
      <h3 className="text-sm font-mono text-muted-foreground mb-3">{title}</h3>
      <div className="rounded-lg border bg-card p-6">{children}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Stateful demo wrappers                                             */
/* ------------------------------------------------------------------ */

function ConfirmationModalDemo() {
  const [defaultOpen, setDefaultOpen] = useState(false);
  const [destructiveOpen, setDestructiveOpen] = useState(false);

  return (
    <div className="flex gap-3">
      <Button variant="outline" onClick={() => setDefaultOpen(true)}>
        Default Confirm
      </Button>
      <Button variant="destructive" onClick={() => setDestructiveOpen(true)}>
        Destructive Confirm
      </Button>
      <ConfirmationModal
        visible={defaultOpen}
        title="Confirm Action"
        description="Are you sure you want to proceed?"
        onConfirm={() => setDefaultOpen(false)}
        onCancel={() => setDefaultOpen(false)}
      />
      <ConfirmationModal
        visible={destructiveOpen}
        title="Delete Resource"
        description="This action cannot be undone."
        variant="destructive"
        confirmLabel="Delete"
        onConfirm={() => setDestructiveOpen(false)}
        onCancel={() => setDestructiveOpen(false)}
      />
    </div>
  );
}

function TextConfirmDialogDemo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="destructive" onClick={() => setOpen(true)}>
        Delete Project
      </Button>
      <TextConfirmDialog
        visible={open}
        title="Delete Project"
        confirmString="DELETE"
        confirmLabel="Delete permanently"
        onConfirm={() => setOpen(false)}
        onCancel={() => setOpen(false)}
      >
        <p className="text-sm text-muted-foreground">
          This will permanently delete the project and all associated data.
        </p>
      </TextConfirmDialog>
    </>
  );
}

function MultiSelectDemo() {
  const [values, setValues] = useState<string[]>(["React"]);

  return (
    <div className="max-w-sm">
      <MultiSelector values={values} onValuesChange={setValues}>
        <MultiSelectorTrigger label="Select frameworks..." />
        <MultiSelectorContent>
          <MultiSelectorInput placeholder="Search frameworks..." />
          <MultiSelectorList>
            <MultiSelectorItem value="React">React</MultiSelectorItem>
            <MultiSelectorItem value="Vue">Vue</MultiSelectorItem>
            <MultiSelectorItem value="Svelte">Svelte</MultiSelectorItem>
            <MultiSelectorItem value="Angular">Angular</MultiSelectorItem>
            <MultiSelectorItem value="Solid">Solid</MultiSelectorItem>
          </MultiSelectorList>
        </MultiSelectorContent>
      </MultiSelector>
    </div>
  );
}

function FilterBarDemo() {
  const [filters, setFilters] = useState<FilterGroup>({
    logicalOperator: "AND",
    conditions: [],
  });

  return (
    <FilterBar
      filterProperties={filterProperties}
      filters={filters}
      onFilterChange={setFilters}
    />
  );
}

function MultiSelectInlineDemo() {
  const [values, setValues] = useState<string[]>(["Next.js"]);

  return (
    <div className="max-w-sm">
      <MultiSelector values={values} onValuesChange={setValues}>
        <MultiSelectorTrigger
          label="Add tags..."
          mode="inline-combobox"
        />
        <MultiSelectorContent>
          <MultiSelectorInput placeholder="Search tags..." />
          <MultiSelectorList>
            <MultiSelectorItem value="Next.js">Next.js</MultiSelectorItem>
            <MultiSelectorItem value="TypeScript">TypeScript</MultiSelectorItem>
            <MultiSelectorItem value="Tailwind">Tailwind</MultiSelectorItem>
            <MultiSelectorItem value="Supabase">Supabase</MultiSelectorItem>
            <MultiSelectorItem value="React">React</MultiSelectorItem>
          </MultiSelectorList>
        </MultiSelectorContent>
      </MultiSelector>
      <p className="text-xs text-muted-foreground mt-2">
        Using <code className="font-mono">mode=&quot;inline-combobox&quot;</code> trigger.
      </p>
    </div>
  );
}

function AssistantChatDemo() {
  const [value, setValue] = useState("");

  return (
    <AssistantChatForm
      value={value}
      onValueChange={setValue}
      onSubmit={(e) => {
        e.preventDefault();
        setValue("");
      }}
    />
  );
}

/* ------------------------------------------------------------------ */
/*  FragmentShowcase                                                    */
/* ------------------------------------------------------------------ */

function FragmentShowcase() {
  return (
    <TooltipProvider>
      <div className="flex flex-col gap-10">
        {/* 1. Admonition */}
        <DemoCard title="Admonition">
          <div className="flex flex-col gap-4">
            <Admonition
              title="Default notice"
              description="This is a default informational callout."
            />
            <Admonition
              type="warning"
              title="Warning notice"
              description="Proceed with caution."
            />
            <Admonition
              type="destructive"
              title="Destructive notice"
              description="This action cannot be undone."
            />
          </div>
        </DemoCard>

        {/* 2. Info Tooltip */}
        <DemoCard title="Info Tooltip">
          <div className="flex items-center gap-2">
            <span className="text-sm">Hover the icon</span>
            <InfoTooltip>
              Additional context shown on hover.
            </InfoTooltip>
          </div>
        </DemoCard>

        {/* 3. Status Codes */}
        <DemoCard title="Status Codes">
          <div className="flex flex-wrap gap-3">
            <StatusCode statusCode={200} method="GET" />
            <StatusCode statusCode={404} method="GET" />
            <StatusCode statusCode={500} method="POST" />
          </div>
        </DemoCard>

        {/* 4. Empty State */}
        <DemoCard title="Empty State">
          <EmptyStatePresentational
            icon={Inbox}
            title="No items found"
            description="Create your first item to get started."
          >
            <Button size="sm">Create Item</Button>
          </EmptyStatePresentational>
        </DemoCard>

        {/* 5. Error Display */}
        <DemoCard title="Error Display">
          <ErrorDisplay
            title="Connection Failed"
            errorMessage="ECONNREFUSED 127.0.0.1:5432 - Could not connect to database."
            supportLabel="View troubleshooting guide"
          />
        </DemoCard>

        {/* 6. Page Container */}
        <DemoCard title="Page Container">
          <div className="flex flex-col gap-3">
            {(["small", "default", "large", "full"] as const).map((size) => (
              <PageContainer key={size} size={size} className="border border-dashed rounded p-3">
                <p className="text-xs text-muted-foreground font-mono">
                  size=&quot;{size}&quot;
                  {size === "small" && " (max-w-3xl)"}
                  {size === "default" && " (max-w-6xl)"}
                  {size === "large" && " (max-w-[1600px])"}
                  {size === "full" && " (no max-width)"}
                </p>
              </PageContainer>
            ))}
          </div>
        </DemoCard>

        {/* 7. Page Header */}
        <DemoCard title="Page Header">
          <PageHeader size="full" className="px-0 py-0">
            <PageHeaderBreadcrumb>
              <span className="text-muted-foreground">Dashboard</span>
              <span className="text-muted-foreground mx-1">/</span>
              <span>Settings</span>
            </PageHeaderBreadcrumb>
            <PageHeaderMeta>
              <PageHeaderSummary>
                <PageHeaderTitle>Project Settings</PageHeaderTitle>
                <PageHeaderDescription>
                  Manage your project configuration and preferences.
                </PageHeaderDescription>
              </PageHeaderSummary>
              <PageHeaderAside>
                <Button size="sm">Save Changes</Button>
              </PageHeaderAside>
            </PageHeaderMeta>
          </PageHeader>
        </DemoCard>

        {/* 8. Page Section */}
        <DemoCard title="Page Section">
          <div className="flex flex-col gap-8">
            <PageSection orientation="vertical">
              <PageSectionSummary>
                <PageSectionTitle>Vertical Layout</PageSectionTitle>
                <PageSectionDescription>
                  Title and content stacked vertically.
                </PageSectionDescription>
              </PageSectionSummary>
              <PageSectionContent>
                <div className="rounded border border-dashed p-4 text-xs text-muted-foreground">
                  Content area
                </div>
              </PageSectionContent>
            </PageSection>
            <PageSection orientation="horizontal">
              <PageSectionSummary>
                <PageSectionTitle>Horizontal Layout</PageSectionTitle>
                <PageSectionDescription>
                  Title beside content on large screens.
                </PageSectionDescription>
              </PageSectionSummary>
              <PageSectionContent>
                <div className="rounded border border-dashed p-4 text-xs text-muted-foreground">
                  Content area
                </div>
              </PageSectionContent>
            </PageSection>
          </div>
        </DemoCard>

        {/* 9. Inner Side Menu */}
        <DemoCard title="Inner Side Menu">
          <div className="w-64 rounded border p-2">
            <InnerSideBarTitle>Navigation</InnerSideBarTitle>
            <InnerSideMenuCollapsible defaultOpen>
              <InnerSideMenuCollapsibleTrigger>
                Pages
              </InnerSideMenuCollapsibleTrigger>
              <InnerSideMenuCollapsibleContent>
                <InnerSideMenuItem href="#" active>
                  <LayoutDashboard className="size-4" />
                  Dashboard
                </InnerSideMenuItem>
                <InnerSideMenuItem href="#">
                  <Settings className="size-4" />
                  Settings
                </InnerSideMenuItem>
                <InnerSideMenuItem href="#">
                  <FileText className="size-4" />
                  Documents
                </InnerSideMenuItem>
              </InnerSideMenuCollapsibleContent>
            </InnerSideMenuCollapsible>
          </div>
        </DemoCard>

        {/* 10. Table of Contents */}
        <DemoCard title="Table of Contents">
          <div className="w-56">
            <AnchorProvider toc={tocEntries}>
              <Toc>
                <TOCItems />
              </Toc>
            </AnchorProvider>
          </div>
        </DemoCard>

        {/* 11. Metric Card */}
        <DemoCard title="Metric Card">
          <div className="max-w-xs">
            <MetricCard>
              <MetricCardHeader>
                <MetricCardLabel tooltip="Total requests in the last 30 days">
                  Total Requests
                </MetricCardLabel>
              </MetricCardHeader>
              <MetricCardContent>
                <MetricCardValue>12,345</MetricCardValue>
                <MetricCardDifferential variant="positive">
                  +12.5%
                </MetricCardDifferential>
              </MetricCardContent>
              <MetricCardSparkline data={sparklineData} />
            </MetricCard>
          </div>
        </DemoCard>

        {/* 12. Logs Bar Chart */}
        <DemoCard title="Logs Bar Chart">
          <LogsBarChart data={logsData} />
        </DemoCard>

        {/* 13. Form Item Layout */}
        <DemoCard title="Form Item Layout">
          <div className="flex flex-col gap-6 max-w-lg">
            <FormItemLayout
              label="Project Name"
              description="Choose a unique name for your project."
            >
              <Input placeholder="my-project" />
            </FormItemLayout>
            <FormItemLayout
              layout="horizontal"
              label="API Key"
              description="Your project API key."
              labelOptional="read-only"
            >
              <Input readOnly value="sk-1234567890abcdef" className="font-mono text-sm" />
            </FormItemLayout>
          </div>
        </DemoCard>

        {/* 14. Data Input */}
        <DemoCard title="Data Input">
          <div className="max-w-md">
            <DataInput
              value="sk-proj-abc123def456ghi789"
              copy
              reveal
            />
          </div>
        </DemoCard>

        {/* 15. Confirmation Modal */}
        <DemoCard title="Confirmation Modal">
          <ConfirmationModalDemo />
        </DemoCard>

        {/* 16. Text Confirm Dialog */}
        <DemoCard title="Text Confirm Dialog">
          <TextConfirmDialogDemo />
        </DemoCard>

        {/* 17. Multi Select */}
        <DemoCard title="Multi Select">
          <MultiSelectDemo />
        </DemoCard>

        {/* 18. Filter Bar */}
        <DemoCard title="Filter Bar">
          <FilterBarDemo />
        </DemoCard>

        {/* 19. Assistant Chat */}
        <DemoCard title="Assistant Chat">
          <div className="max-w-lg">
            <AssistantChatDemo />
          </div>
        </DemoCard>

        {/* 20. Multi Select (inline-combobox) */}
        <DemoCard title="Multi Select Inline Combobox">
          <MultiSelectInlineDemo />
        </DemoCard>

        {/* 21. Metric Card with href + icon */}
        <DemoCard title="Metric Card Enhanced">
          <div className="max-w-xs">
            <MetricCard>
              <MetricCardHeader href="#" icon={<BarChart3 className="size-4" />}>
                <MetricCardLabel tooltip="Revenue in the last 30 days">
                  Revenue
                </MetricCardLabel>
              </MetricCardHeader>
              <MetricCardContent>
                <MetricCardValue>$48,290</MetricCardValue>
                <MetricCardDifferential variant="negative">
                  -3.2%
                </MetricCardDifferential>
              </MetricCardContent>
              <MetricCardSparkline data={sparklineData} />
            </MetricCard>
          </div>
        </DemoCard>

        {/* 22. Filter Bar note */}
        <DemoCard title="Filter Bar Enhanced">
          <div className="flex flex-col gap-3">
            <FilterBarDemo />
            <p className="text-xs text-muted-foreground">
              FilterBar supports async option loading, type-aware inputs (string / number / date),
              custom value components, recursive groups, and an actions slot.
            </p>
          </div>
        </DemoCard>
      </div>
    </TooltipProvider>
  );
}

export { FragmentShowcase };
