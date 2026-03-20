/**
 * [INPUT]: @supabase/ssr createBrowserClient
 * [OUTPUT]: createClient() - browser-side Supabase instance
 * [POS]: lib/supabase client-side factory, consumed by client components
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */
import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
  );
}
