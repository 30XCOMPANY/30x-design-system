/**
 * [INPUT]: @/lib/supabase/client createClient, react hooks
 * [OUTPUT]: RealtimeCursor component — shows collaborator cursors via Supabase Presence
 * [POS]: blocks/ realtime collaboration layer, renders remote cursors as colored SVG arrows
 * [PROTOCOL]: Update this header on change, then check CLAUDE.md
 */
"use client";

import { useEffect, useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";
import type { RealtimeChannel } from "@supabase/supabase-js";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface CursorState {
  x: number;
  y: number;
  userId: string;
  userName?: string;
  color: string;
}

interface RealtimeCursorProps {
  channelName: string;
  userId: string;
  userName?: string;
  color?: string;
  className?: string;
}

/* ------------------------------------------------------------------ */
/*  Cursor SVG                                                         */
/* ------------------------------------------------------------------ */

function CursorArrow({ color }: { color: string }) {
  return (
    <svg
      width="16"
      height="20"
      viewBox="0 0 16 20"
      fill="none"
      aria-hidden="true"
    >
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
/*  RealtimeCursor                                                     */
/* ------------------------------------------------------------------ */

export function RealtimeCursor({
  channelName,
  userId,
  userName,
  color = "#3b82f6",
  className,
}: RealtimeCursorProps) {
  const [cursors, setCursors] = useState<Map<string, CursorState>>(new Map());
  const channelRef = useRef<RealtimeChannel | null>(null);

  useEffect(() => {
    const supabase = createClient();
    const channel = supabase.channel(channelName);
    channelRef.current = channel;

    /* ---------- presence sync ---------- */

    channel.on("presence", { event: "sync" }, () => {
      const state = channel.presenceState<CursorState>();
      const next = new Map<string, CursorState>();

      for (const presences of Object.values(state)) {
        for (const p of presences) {
          if (p.userId !== userId) {
            next.set(p.userId, p);
          }
        }
      }

      setCursors(next);
    });

    channel.subscribe(async (status) => {
      if (status === "SUBSCRIBED") {
        await channel.track({ x: 0, y: 0, userId, userName, color });
      }
    });

    /* ---------- mouse tracking ---------- */

    function onMouseMove(e: MouseEvent) {
      channel.track({ x: e.clientX, y: e.clientY, userId, userName, color });
    }

    document.addEventListener("mousemove", onMouseMove);

    /* ---------- cleanup ---------- */

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      supabase.removeChannel(channel);
    };
  }, [channelName, userId, userName, color]);

  /* ---------- render ---------- */

  return (
    <div
      className={cn("pointer-events-none fixed inset-0 z-50 overflow-hidden", className)}
      aria-hidden="true"
    >
      {Array.from(cursors.values()).map((cursor) => (
        <div
          key={cursor.userId}
          className="absolute transition-transform duration-75"
          style={{
            transform: `translate(${cursor.x}px, ${cursor.y}px)`,
          }}
        >
          <CursorArrow color={cursor.color} />
          {cursor.userName && (
            <span
              className="ml-3 mt-1 inline-block rounded px-1.5 py-0.5 text-xs font-medium text-white whitespace-nowrap"
              style={{ backgroundColor: cursor.color }}
            >
              {cursor.userName}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
