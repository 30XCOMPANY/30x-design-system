/**
 * [INPUT]: @/lib/supabase/client createClient, @/components/ui/avatar Avatar/AvatarImage/AvatarFallback,
 *          @/components/ui/skeleton Skeleton, @/lib/utils cn
 * [OUTPUT]: CurrentUserAvatar component — displays logged-in user's avatar from Supabase Auth
 * [POS]: blocks/ auth-aware avatar, fetches user on mount and renders with size variants
 * [PROTOCOL]: Update this header on change, then check CLAUDE.md
 */
"use client";

import { useEffect, useState } from "react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface CurrentUserAvatarProps {
  size?: "sm" | "default" | "lg";
  className?: string;
}

const SIZE_CLASS: Record<NonNullable<CurrentUserAvatarProps["size"]>, string> = {
  sm: "size-6",
  default: "size-8",
  lg: "size-10",
};

/* ------------------------------------------------------------------ */
/*  CurrentUserAvatar                                                  */
/* ------------------------------------------------------------------ */

export function CurrentUserAvatar({
  size = "default",
  className,
}: CurrentUserAvatarProps) {
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [fallback, setFallback] = useState<string>("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUser() {
      const supabase = createClient();
      const { data } = await supabase.auth.getUser();
      const user = data?.user;

      if (user) {
        const url = user.user_metadata?.avatar_url as string | undefined;
        const email = user.email ?? "";
        setAvatarUrl(url ?? null);
        setFallback(email.charAt(0).toUpperCase());
      }

      setLoading(false);
    }

    fetchUser();
  }, []);

  if (loading) {
    return <Skeleton className={cn("rounded-full", SIZE_CLASS[size], className)} />;
  }

  return (
    <Avatar size={size} className={className}>
      {avatarUrl && <AvatarImage src={avatarUrl} alt="User avatar" />}
      <AvatarFallback>{fallback}</AvatarFallback>
    </Avatar>
  );
}
