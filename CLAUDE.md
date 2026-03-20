# VoiceAgent - AI Voice Agent Platform
Next.js 15 + Supabase + TypeScript + Tailwind CSS 4 + shadcn/ui (new-york) + tailwindcss-animate

<directory>
app/          - App Router pages & layouts (7 auth routes, 1 protected route)
components/   - UI components: auth forms, tutorial, shadcn/ui primitives (53 atoms), 19 fragments, 7 blocks
lib/          - Shared utilities & Supabase client factories
hooks/        - Custom React hooks (use-mobile, use-infinite-query)
.cursor/rules/ - Supabase AI editor rules (migrations, RLS, edge functions, realtime)
</directory>

<config>
package.json        - Dependencies: @supabase/ssr, @supabase/supabase-js, shadcn/ui, next-themes
tsconfig.json       - ES2017 target, bundler resolution, @/* path alias
components.json     - shadcn/ui config: new-york style, RSC enabled, lucide icons
postcss.config.mjs  - @tailwindcss/postcss (v4)
next.config.ts      - cacheComponents enabled
proxy.ts            - Next.js middleware: Supabase session refresh + auth redirect
.env.example        - NEXT_PUBLIC_SUPABASE_URL + NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
eslint.config.mjs   - ESLint 9 flat config with next preset
</config>

Tailwind v4: config lives in app/globals.css via @theme inline, no tailwind.config.ts needed.

[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
