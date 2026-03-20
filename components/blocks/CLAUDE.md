# components/blocks/
> L2 | Parent: components/CLAUDE.md

Supabase-integrated UI blocks. Each uses `createClient()` from `@/lib/supabase/client`
for direct backend interaction (Auth, Storage, Realtime).

## Members
social-auth.tsx:            OAuth login buttons (github/google) via supabase.auth.signInWithOAuth
dropzone.tsx:               Drag-and-drop file upload to Supabase Storage with progress/status
realtime-cursor.tsx:        Collaborative cursors via Supabase Realtime Presence
current-user-avatar.tsx:    Auth-aware avatar, fetches user on mount, renders with size variants
realtime-avatar-stack.tsx:  Overlapping avatar row driven by Realtime Presence, +N overflow badge
realtime-chat.tsx:          Ephemeral broadcast chat UI with auto-scroll, own/other message alignment

[PROTOCOL]: Update this header on change, then check CLAUDE.md
