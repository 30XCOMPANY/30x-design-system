/**
 * [INPUT]: Button from @/components/ui/button, Popover, PopoverTrigger,
 *          PopoverContent from @/components/ui/popover, Command, CommandInput,
 *          CommandList, CommandEmpty, CommandGroup, CommandItem from @/components/ui/command,
 *          ExpandingTextarea from @/components/ui/expanding-textarea,
 *          lucide icons (SendHorizontal, Loader2), cn from @/lib/utils
 * [OUTPUT]: AssistantChatForm, AssistantCommandPopover
 * [POS]: ui-patterns/assistant-chat, AI chat input form with slash-command support
 * [PROTOCOL]: Update this header on change, then check CLAUDE.md
 */
"use client";

import * as React from "react";
import { SendHorizontal, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
} from "@/components/ui/command";
import { ExpandingTextarea } from "@/components/ui/expanding-textarea";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface AssistantChatFormProps {
  icon?: React.ReactNode;
  value: string;
  loading?: boolean;
  disabled?: boolean;
  onValueChange: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  className?: string;
}

interface AssistantCommandPopoverProps {
  commands?: Array<{ value: string; label: string; description?: string }>;
  onSelect?: (command: string) => void;
  children: React.ReactNode;
  className?: string;
}

/* ------------------------------------------------------------------ */
/*  AssistantChatForm                                                  */
/* ------------------------------------------------------------------ */

function AssistantChatForm({
  icon,
  value,
  loading = false,
  disabled = false,
  onValueChange,
  onSubmit,
  className,
}: AssistantChatFormProps) {
  const canSubmit = value.trim().length > 0 && !loading && !disabled;

  const handleKeyDown = React.useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        if (canSubmit) {
          onSubmit(e as unknown as React.FormEvent);
        }
      }
    },
    [canSubmit, onSubmit],
  );

  return (
    <form
      onSubmit={onSubmit}
      className={cn(
        "flex items-end gap-2 rounded-lg border bg-background p-2",
        className,
      )}
    >
      {icon && (
        <div className="flex shrink-0 items-center pb-1 pl-1 text-muted-foreground">
          {icon}
        </div>
      )}

      <ExpandingTextarea
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Type a message..."
        disabled={loading || disabled}
        className="min-h-[36px] border-0 shadow-none focus-visible:ring-0"
      />

      <Button
        type="submit"
        size="icon-sm"
        disabled={!canSubmit}
        className="shrink-0"
      >
        {loading ? (
          <Loader2 className="size-4 animate-spin" />
        ) : (
          <SendHorizontal className="size-4" />
        )}
      </Button>
    </form>
  );
}

/* ------------------------------------------------------------------ */
/*  AssistantCommandPopover                                            */
/* ------------------------------------------------------------------ */

function AssistantCommandPopover({
  commands = [],
  onSelect,
  children,
  className,
}: AssistantCommandPopoverProps) {
  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = React.useState("");

  /* Detect slash prefix from children's value prop */
  const childValue = React.useMemo(() => {
    const child = React.Children.only(children) as React.ReactElement<{ value?: string }>;
    return child?.props?.value ?? "";
  }, [children]);

  React.useEffect(() => {
    setOpen(childValue.startsWith("/") && commands.length > 0);
    if (childValue.startsWith("/")) {
      setSearch(childValue.slice(1));
    }
  }, [childValue, commands.length]);

  const handleSelect = React.useCallback(
    (cmd: string) => {
      onSelect?.(cmd);
      setOpen(false);
    },
    [onSelect],
  );

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>{children}</PopoverTrigger>
      <PopoverContent
        align="start"
        side="top"
        className={cn("w-64 p-0", className)}
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        <Command>
          <CommandInput
            value={search}
            onValueChange={setSearch}
            placeholder="Search commands..."
            className="h-8"
          />
          <CommandList>
            <CommandEmpty>No commands found.</CommandEmpty>
            <CommandGroup>
              {commands
                .filter((cmd) =>
                  cmd.value.toLowerCase().includes(search.toLowerCase()),
                )
                .map((cmd) => (
                  <CommandItem
                    key={cmd.value}
                    value={cmd.value}
                    onSelect={() => handleSelect(cmd.value)}
                  >
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">/{cmd.label}</span>
                      {cmd.description && (
                        <span className="text-xs text-muted-foreground">
                          {cmd.description}
                        </span>
                      )}
                    </div>
                  </CommandItem>
                ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

export { AssistantChatForm, AssistantCommandPopover };
export type { AssistantChatFormProps, AssistantCommandPopoverProps };
