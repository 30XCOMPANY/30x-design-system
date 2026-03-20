"use client";

/**
 * [INPUT]: Avatar/AvatarFallback/AvatarGroup/AvatarGroupCount from @/components/ui/avatar,
 *          Button from @/components/ui/button, Badge from @/components/ui/badge,
 *          ScrollArea from @/components/ui/scroll-area,
 *          ExpandingTextarea from @/components/ui/expanding-textarea,
 *          lucide-react icons (Upload, Github, SendHorizontal),
 *          React
 * [OUTPUT]: BlockShowcase -- static mock demos of all Supabase-integrated block components
 * [POS]: app/design-system/_sections, visual-only showcase of blocks/ components without Supabase
 * [PROTOCOL]: Update this header on change, then check CLAUDE.md
 */

import * as React from "react";
import { Upload, Github, SendHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ExpandingTextarea } from "@/components/ui/expanding-textarea";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  DemoCard                                                           */
/* ------------------------------------------------------------------ */

function DemoCard({
  title,
  note,
  children,
}: {
  title: string;
  note?: string;
  children: React.ReactNode;
}) {
  return (
    <div id={title.toLowerCase().replace(/\s+/g, "-")} className="scroll-mt-20">
      <h3 className="text-sm font-mono text-muted-foreground mb-1">{title}</h3>
      {note && (
        <p className="text-xs text-muted-foreground/60 mb-3">{note}</p>
      )}
      <div className="rounded-lg border bg-card p-6">{children}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Google icon (inline SVG for static demo)                           */
/* ------------------------------------------------------------------ */

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18A10.96 10.96 0 0 0 1 12c0 1.77.42 3.45 1.18 4.93l3.66-2.84z" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Cursor SVG (reused from realtime-cursor)                           */
/* ------------------------------------------------------------------ */

function CursorArrow({ color }: { color: string }) {
  return (
    <svg width="16" height="20" viewBox="0 0 16 20" fill="none" aria-hidden="true">
      <path
        d="M0.928 0.640L15.168 11.136C15.616 11.456 15.376 12.160 14.816 12.160H8.512L5.344 19.136C5.184 19.488 4.704 19.488 4.544 19.136L0.160 1.280C0.032 0.896 0.544 0.368 0.928 0.640Z"
        fill={color}
      />
      <path
        d="M0.928 0.640L15.168 11.136C15.616 11.456 15.376 12.160 14.816 12.160H8.512L5.344 19.136C5.184 19.488 4.704 19.488 4.544 19.136L0.160 1.280C0.032 0.896 0.544 0.368 0.928 0.640Z"
        stroke="white"
        strokeWidth="0.5"
      />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Mock chat messages                                                 */
/* ------------------------------------------------------------------ */

const MOCK_MESSAGES = [
  { id: "1", userName: "Alice", text: "Hey, check out the new design!", own: false, time: "10:30" },
  { id: "2", userName: "You", text: "Looks great! I love the color scheme.", own: true, time: "10:31" },
  { id: "3", userName: "Bob", text: "Should we ship this today?", own: false, time: "10:32" },
];

/* ================================================================== */
/*  BlockShowcase                                                      */
/* ================================================================== */

export function BlockShowcase() {
  return (
    <div className="flex flex-col gap-10">
      {/* 1. Social Auth */}
      <DemoCard
        title="Social Auth"
        note="Static demo -- OAuth buttons render but won't redirect without Supabase."
      >
        <div className="flex flex-col gap-2 max-w-sm">
          <Button variant="outline" icon={<Github className="size-4" />}>
            Continue with GitHub
          </Button>
          <Button variant="outline" icon={<GoogleIcon className="size-4" />}>
            Continue with Google
          </Button>
        </div>
      </DemoCard>

      {/* 2. Dropzone */}
      <DemoCard
        title="Dropzone"
        note="Static demo -- drag-and-drop UI shell without Supabase Storage."
      >
        <div className="flex flex-col gap-3 max-w-md">
          <div className="flex flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-muted-foreground/25 p-8 text-center">
            <Upload className="size-8 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              Drag &amp; drop files here, or click to browse
            </p>
            <p className="text-xs text-muted-foreground/60">Max 10MB per file</p>
          </div>
        </div>
      </DemoCard>

      {/* 3. Current User Avatar */}
      <DemoCard
        title="Current User Avatar"
        note="Requires Supabase auth -- showing static fallback avatar."
      >
        <div className="flex items-center gap-4">
          <Avatar size="sm">
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
          <Avatar size="lg">
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
          <span className="text-sm text-muted-foreground">
            sm / default / lg
          </span>
        </div>
      </DemoCard>

      {/* 4. Realtime Cursor */}
      <DemoCard
        title="Realtime Cursor"
        note="Static demo -- shows cursor rendering without Supabase Realtime."
      >
        <div className="relative h-32 rounded border border-dashed bg-muted/30">
          {/* Fake cursor 1 */}
          <div className="absolute" style={{ top: 24, left: 60 }}>
            <CursorArrow color="#3b82f6" />
            <span className="ml-3 mt-1 inline-block rounded px-1.5 py-0.5 text-xs font-medium text-white whitespace-nowrap bg-blue-500">
              Alice
            </span>
          </div>
          {/* Fake cursor 2 */}
          <div className="absolute" style={{ top: 64, left: 180 }}>
            <CursorArrow color="#ef4444" />
            <span className="ml-3 mt-1 inline-block rounded px-1.5 py-0.5 text-xs font-medium text-white whitespace-nowrap bg-red-500">
              Bob
            </span>
          </div>
        </div>
      </DemoCard>

      {/* 5. Realtime Avatar Stack */}
      <DemoCard
        title="Realtime Avatar Stack"
        note="Static demo -- overlapping avatars without Supabase Presence."
      >
        <AvatarGroup>
          <Avatar>
            <AvatarFallback>A</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>B</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>C</AvatarFallback>
          </Avatar>
          <AvatarGroupCount>+2</AvatarGroupCount>
        </AvatarGroup>
      </DemoCard>

      {/* 6. Realtime Chat */}
      <DemoCard
        title="Realtime Chat"
        note="Static demo -- chat UI shell with mock messages, no Supabase broadcast."
      >
        <div className="flex flex-col h-72 max-w-lg rounded border">
          {/* Message list */}
          <ScrollArea className="flex-1 px-4 py-2">
            <div className="flex flex-col gap-3">
              {MOCK_MESSAGES.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    "flex items-start gap-2",
                    msg.own && "flex-row-reverse",
                  )}
                >
                  <Avatar size="sm">
                    <AvatarFallback>
                      {msg.userName.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div
                    className={cn(
                      "flex max-w-[70%] flex-col gap-0.5",
                      msg.own && "items-end",
                    )}
                  >
                    <div className="flex items-baseline gap-1.5 text-xs text-muted-foreground">
                      <span className="font-medium">{msg.userName}</span>
                      <span>{msg.time}</span>
                    </div>
                    <div
                      className={cn(
                        "rounded-lg px-3 py-1.5 text-sm",
                        msg.own
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted",
                      )}
                    >
                      {msg.text}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
          {/* Input area */}
          <div className="flex items-end gap-2 border-t p-3">
            <ExpandingTextarea
              placeholder="Type a message..."
              className="min-h-[36px]"
              readOnly
            />
            <Button size="icon" disabled>
              <SendHorizontal />
            </Button>
          </div>
        </div>
      </DemoCard>

      {/* 7. Infinite Query */}
      <DemoCard
        title="Infinite Query"
        note="React hook -- no visual component, showing usage example."
      >
        <pre className="overflow-x-auto rounded bg-muted p-4 text-xs leading-relaxed">
{`import { useInfiniteQuery } from "@/hooks/use-infinite-query";

const { data, isLoading, hasNextPage, fetchNextPage } =
  useInfiniteQuery<Row>({
    table: "posts",
    select: "id, title, created_at",
    pageSize: 20,
    orderBy: { column: "created_at", ascending: false },
  });

// data: Row[]        -- accumulated rows
// hasNextPage: bool   -- more pages available
// fetchNextPage()     -- load next page`}
        </pre>
      </DemoCard>
    </div>
  );
}
