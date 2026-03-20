"use client";

/**
 * [INPUT]: Button from @/components/ui/button, Badge from @/components/ui/badge,
 *          Dialog/DialogTrigger/DialogContent/DialogHeader/DialogTitle/DialogDescription/
 *          DialogFooter/DialogSection/DialogSectionSeparator from @/components/ui/dialog,
 *          lucide-react icons (Mail, Plus, ArrowRight), React
 * [OUTPUT]: AtomShowcaseEnhanced -- demos for new button/badge variants + dialog sections
 * [POS]: app/design-system/_sections, showcases enhanced atom features (warning, loading, icon, etc.)
 * [PROTOCOL]: Update this header on change, then check CLAUDE.md
 */

import * as React from "react";
import { Mail, Plus, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogSection,
  DialogSectionSeparator,
} from "@/components/ui/dialog";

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
    <div id={title.toLowerCase().replace(/\s+/g, "-")} className="scroll-mt-20">
      <h3 className="text-sm font-mono text-muted-foreground mb-3">{title}</h3>
      <div className="rounded-lg border bg-card p-6">{children}</div>
    </div>
  );
}

/* ================================================================== */
/*  AtomShowcaseEnhanced                                               */
/* ================================================================== */

export function AtomShowcaseEnhanced() {
  return (
    <div className="grid gap-10">
      {/* Button warning */}
      <DemoCard title="Button Warning">
        <div className="flex flex-wrap gap-3">
          <Button variant="warning">Warning Action</Button>
          <Button variant="warning" size="sm">Small Warning</Button>
        </div>
      </DemoCard>

      {/* Button loading */}
      <DemoCard title="Button Loading">
        <div className="flex flex-wrap gap-3">
          <Button loading>Saving...</Button>
          <Button loading variant="outline">Loading...</Button>
          <Button loading variant="destructive">Deleting...</Button>
        </div>
      </DemoCard>

      {/* Button with icon */}
      <DemoCard title="Button Icon">
        <div className="flex flex-wrap gap-3">
          <Button icon={<Mail />}>Send Email</Button>
          <Button icon={<Plus />} iconRight={<ArrowRight />}>
            Create
          </Button>
          <Button variant="outline" icon={<Plus />}>Add Item</Button>
        </div>
      </DemoCard>

      {/* Badge warning + success */}
      <DemoCard title="Badge Warning + Success">
        <div className="flex flex-wrap gap-3">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="destructive">Destructive</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="outline">Outline</Badge>
        </div>
      </DemoCard>

      {/* Dialog sections */}
      <DemoCard title="Dialog Sections">
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">Open Sectioned Dialog</Button>
          </DialogTrigger>
          <DialogContent className="p-0 gap-0">
            <DialogHeader className="px-6 pt-6">
              <DialogTitle>Account Settings</DialogTitle>
              <DialogDescription>
                Manage your account configuration.
              </DialogDescription>
            </DialogHeader>
            <DialogSectionSeparator />
            <DialogSection>
              <p className="text-sm font-medium mb-1">General</p>
              <p className="text-sm text-muted-foreground">
                Configure display name, timezone, and language preferences.
              </p>
            </DialogSection>
            <DialogSectionSeparator />
            <DialogSection>
              <p className="text-sm font-medium mb-1">Danger Zone</p>
              <p className="text-sm text-muted-foreground">
                Irreversible and destructive actions.
              </p>
            </DialogSection>
            <DialogSectionSeparator />
            <DialogFooter className="px-6 py-4">
              <Button>Save Changes</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </DemoCard>
    </div>
  );
}
