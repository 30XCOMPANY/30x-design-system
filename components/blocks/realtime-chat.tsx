/**
 * [INPUT]: @/lib/supabase/client createClient, @/components/ui/scroll-area ScrollArea,
 *          @/components/ui/avatar Avatar/AvatarFallback, @/components/ui/button Button,
 *          @/components/ui/expanding-textarea ExpandingTextarea, @/lib/utils cn, lucide-react SendHorizontal
 * [OUTPUT]: RealtimeChat component — ephemeral broadcast-based chat UI
 * [POS]: blocks/ realtime chat, uses Supabase broadcast for live messaging within a channel
 * [PROTOCOL]: Update this header on change, then check CLAUDE.md
 */
"use client";

import {
  useEffect,
  useState,
  useRef,
  useCallback,
  type KeyboardEvent,
} from "react";
import { SendHorizontal } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ExpandingTextarea } from "@/components/ui/expanding-textarea";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface ChatMessage {
  id: string;
  userId: string;
  userName: string;
  text: string;
  timestamp: string;
}

interface RealtimeChatProps {
  channelName: string;
  className?: string;
}

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function formatTime(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

/* ------------------------------------------------------------------ */
/*  RealtimeChat                                                       */
/* ------------------------------------------------------------------ */

export function RealtimeChat({ channelName, className }: RealtimeChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [currentUser, setCurrentUser] = useState<{
    id: string;
    name: string;
  } | null>(null);

  const bottomRef = useRef<HTMLDivElement>(null);
  const channelRef = useRef<ReturnType<
    ReturnType<typeof createClient>["channel"]
  > | null>(null);
  const supabaseRef = useRef<ReturnType<typeof createClient> | null>(null);

  /* ---------------------------------------------------------------- */
  /*  Bootstrap: auth + channel subscription                           */
  /* ---------------------------------------------------------------- */

  useEffect(() => {
    const supabase = createClient();
    supabaseRef.current = supabase;

    let mounted = true;

    async function init() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!mounted) return;

      if (user) {
        setCurrentUser({
          id: user.id,
          name:
            user.user_metadata?.full_name ??
            user.email ??
            user.id.slice(0, 8),
        });
      }

      const channel = supabase.channel(channelName);

      channel
        .on("broadcast", { event: "message" }, ({ payload }) => {
          if (!mounted) return;
          setMessages((prev) => [...prev, payload as ChatMessage]);
        })
        .subscribe();

      channelRef.current = channel;
    }

    init();

    return () => {
      mounted = false;
      if (channelRef.current) {
        supabase.removeChannel(channelRef.current);
      }
    };
  }, [channelName]);

  /* ---------------------------------------------------------------- */
  /*  Auto-scroll on new messages                                      */
  /* ---------------------------------------------------------------- */

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  /* ---------------------------------------------------------------- */
  /*  Send message                                                     */
  /* ---------------------------------------------------------------- */

  const sendMessage = useCallback(async () => {
    const text = input.trim();
    if (!text || !currentUser || !channelRef.current) return;

    const msg: ChatMessage = {
      id: generateId(),
      userId: currentUser.id,
      userName: currentUser.name,
      text,
      timestamp: new Date().toISOString(),
    };

    setInput("");
    setMessages((prev) => [...prev, msg]);

    await channelRef.current.send({
      type: "broadcast",
      event: "message",
      payload: msg,
    });
  }, [input, currentUser]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
      }
    },
    [sendMessage],
  );

  /* ---------------------------------------------------------------- */
  /*  Render                                                           */
  /* ---------------------------------------------------------------- */

  const isOwn = (msg: ChatMessage) => msg.userId === currentUser?.id;

  return (
    <div className={cn("flex h-full flex-col", className)}>
      {/* Message list */}
      <ScrollArea className="flex-1 px-4 py-2">
        <div className="flex flex-col gap-3">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                "flex items-start gap-2",
                isOwn(msg) && "flex-row-reverse",
              )}
            >
              <Avatar size="sm">
                <AvatarFallback>
                  {msg.userName.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>

              <div
                className={cn(
                  "flex max-w-[70%] flex-col gap-0.5",
                  isOwn(msg) && "items-end",
                )}
              >
                <div className="flex items-baseline gap-1.5 text-xs text-muted-foreground">
                  <span className="font-medium">{msg.userName}</span>
                  <span>{formatTime(msg.timestamp)}</span>
                </div>
                <div
                  className={cn(
                    "rounded-lg px-3 py-1.5 text-sm",
                    isOwn(msg)
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted",
                  )}
                >
                  {msg.text}
                </div>
              </div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>
      </ScrollArea>

      {/* Input area */}
      <div className="flex items-end gap-2 border-t p-3">
        <ExpandingTextarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a message..."
          className="min-h-[36px]"
        />
        <Button
          size="icon"
          disabled={!input.trim() || !currentUser}
          onClick={sendMessage}
        >
          <SendHorizontal />
        </Button>
      </div>
    </div>
  );
}
