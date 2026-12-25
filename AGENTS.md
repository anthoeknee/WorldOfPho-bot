# AGENTS.md

Guidance for LLMs and developers working in the **World of Pho** Discord bot repository (`world-of-pho-bot`).

## Project Overview

This is the Discord bot for **The World of Pho**, running in Docker (`pho_discord_bot`) alongside the VPS backend and self-hosted **PostgreSQL 17** database.

- **Stack:** Node 22, TypeScript (ESM, `.js` import extensions), `discord.js` v14, `pg`, `zod`, `dotenv`.
- **Database:** Direct PostgreSQL connection via `pg` (`src/clients/db.ts`). The project migrated off Supabase; do **not** add new Supabase client, Auth, or CLI dependencies.
- **Deployment:** Orchestrated from the parent VPS infra repo (`/opt/game-of-pho`): `docker compose build discord-bot && docker compose up -d discord-bot`.

## Directory Structure

```text
discord-bot/
├── AGENTS.md                   # This file
├── Dockerfile                  # Production container image
├── package.json                # dev, build, start, typecheck, deploy-commands
├── tsconfig.json               # TypeScript config (ESM)
├── migrations/                 # Historical bot/legacy SQL migrations (prefer backend/migrations/ for new shared schema)
└── src/
    ├── index.ts                # Bot bootstrap, command loading, listeners, graceful shutdown
    ├── config.ts               # Zod-validated runtime env config (import here instead of process.env)
    ├── deploy-commands.ts      # Registers slash commands with Discord
    ├── clients/
    │   ├── db.ts               # pg Pool (DATABASE_URL, max: 10)
    │   └── discord.ts          # discord.js Client factory
    ├── commands/
    │   ├── admin/              # admin.ts (role-gated via config.ADMIN_ROLE_ID)
    │   ├── game/               # guildLogs.ts, notifications.ts, profile.ts
    │   └── general/            # link.ts, ping.ts, unlink.ts
    ├── listeners/
    │   ├── interactionCreate.ts # Slash command & autocomplete dispatcher
    │   └── supabaseRealtime.ts # Legacy-named listener started on ClientReady
    ├── types/
    │   ├── command.ts          # Command & SlashCommandData interfaces
    │   └── supabase.ts         # Legacy generated types (do not rely on gen:types)
    └── utils/
        ├── embeds.ts           # Shared Discord embed builders
        ├── loadCommands.ts     # Dynamic loader for src/commands/
        ├── logger.ts           # Structured logger
        ├── requireLink.ts      # Ensures Discord user is linked to a game account
        └── supabaseRpc.ts      # Legacy-named helper calling SELECT public.<fn>(...) directly on pg Pool
```

## Key Conventions & Patterns

1. **ESM `.js` extensions in imports:** Always import local TypeScript modules with `.js` extensions (e.g., `import { pool } from '../clients/db.js';`), never `.ts`.
2. **Environment config (`src/config.ts`):**
   - Always validate new environment variables in `src/config.ts` with `zod` and import `config` — never read `process.env` directly inside commands or listeners.
   - Note: `docker-compose.yml` passes `BACKEND_URL=http://backend:3000` into the container, though it is not yet declared in `src/config.ts`. Add it to `envSchema` when wiring backend HTTP calls.
3. **Slash commands (`src/types/command.ts`):**
   - Place new commands under `src/commands/<category>/<name>.ts` (`general/`, `game/`, or `admin/`).
   - Export a `Command` object with `data`, `execute(interaction)`, and optional `autocomplete(interaction)`.
   - `loadCommands()` auto-discovers commands in `src/commands/`; after adding or changing command definitions, run `npm run deploy-commands` to register them with Discord.
4. **Auth & permissions:**
   - For player-specific commands, gate with `requireLink` (`src/utils/requireLink.ts`).
   - For admin commands, verify the caller has `config.ADMIN_ROLE_ID` (and enforce server-side DB scopes when invoking admin mutations).
5. **Database & backend access:**
   - Use parameterized `pool.query(...)` from `src/clients/db.ts` for reads or `callRpc()` (which executes parameterized `SELECT public.<fn>(...)` on PostgreSQL, despite its legacy `supabaseRpc.ts` name).
   - Prefer calling the backend API (`http://backend:3000/api/v1/...`) for mutations that have server-authoritative validation, rate limits, or WebSocket side effects instead of duplicating economy logic in the bot.
   - New shared PostgreSQL schema changes belong in the sibling `backend/migrations/` folder.
6. **Legacy Supabase leftovers:**
   - Ignore `npm run gen:types` in `package.json` — it targets the retired Supabase CLI workflow.
   - Do not introduce new `supabase`-named files or helpers; keep edits scoped when touching `supabaseRpc.ts` or `supabaseRealtime.ts`.
7. **Logging & secrets:**
   - Use `logger` from `src/utils/logger.ts`. Never commit `.env` files or log `DISCORD_TOKEN`, `DATABASE_URL`, or raw user secrets.

## Commands

Inside `discord-bot/`:

```bash
npm run typecheck        # Type-check without emitting (tsc --noEmit)
npm run build            # Compile TypeScript (tsc -> dist/)
npm run dev              # Run locally with hot reload (tsx watch src/index.ts)
npm run deploy-commands  # Register slash commands with Discord
npm start                # Run compiled output (node dist/index.js)
```

From the parent VPS infra root (`/opt/game-of-pho`):

```bash
docker compose build discord-bot && docker compose up -d discord-bot
docker compose logs -f --tail=50 discord-bot
```
