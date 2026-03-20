/**
 * [INPUT]: @/lib/supabase/client createClient, @/components/ui/avatar Avatar/AvatarImage/AvatarFallback/AvatarGroup/AvatarGroupCount, @/lib/utils cn
 * [OUTPUT]: RealtimeAvatarStack component — presence-driven overlapping avatar row
 * [POS]: blocks/ realtime presence visualizer, shows who is online in a channel
 * [PROTOCOL]: Update this header on change, then check CLAUDE.md
 */
"use client";

import { useEffect, useState, useRef } from "react";
import { createClient } from "@/lib/supabase/client";
import {
  Avatar,
  AvatarImage,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface PresenceUser {
  userId: string;
  userName: string;
  avatarUrl?: string;
}

interface RealtimeAvatarStackProps {
  channelName: string;
  maxVisible?: number;
  size?: "sm" | "default" | "lg";
  className?: string;
}

/* ------------------------------------------------------------------ */
/*  RealtimeAvatarStack                                                */
/* ------------------------------------------------------------------ */

export function RealtimeAvatarStack({
  channelName,
  maxVisible = 3,
  size = "default",
  className,
}: RealtimeAvatarStackProps) {
  const [users, setUsers] = useState<PresenceUser[]>([]);
  const channelRef = useRef<ReturnType<
    ReturnType<typeof createClient>["channel"]
  > | null>(null);

  useEffect(() => {
    const supabase = createClient();
    const channel = supabase.channel(channelName);

    channel
      .on("presence", { event: "sync" }, () => {
        const state = channel.presenceState<PresenceUser>();
        const online: PresenceUser[] = [];
        const seen = new Set<string>();

        for (const entries of Object.values(state)) {
          for (const entry of entries) {
            if (!seen.has(entry.userId)) {
              seen.add(entry.userId);
              online.push({
                userId: entry.userId,
                userName: entry.userName,
                avatarUrl: entry.avatarUrl,
              });
            }
          }
        }

        setUsers(online);
      })
      .subscribe();

    channelRef.current = channel;

    return () => {
      supabase.removeChannel(channel);
    };
  }, [channelName]);

  /* ---------------------------------------------------------------- */
  /*  Render                                                           */
  /* ---------------------------------------------------------------- */

  const visible = users.slice(0, maxVisible);
  const overflow = users.length - maxVisible;

  return (
    <AvatarGroup className={cn(className)}>
      {visible.map((user) => (
        <Avatar key={user.userId} size={size}>
          {user.avatarUrl ? (
            <AvatarImage src={user.avatarUrl} alt={user.userName} />
          ) : null}
          <AvatarFallback>
            {user.userName.charAt(0).toUpperCase()}
          </AvatarFallback>
        </Avatar>
      ))}
      {overflow > 0 && (
        <AvatarGroupCount>+{overflow}</AvatarGroupCount>
      )}
    </AvatarGroup>
  );
}
