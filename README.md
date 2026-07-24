# MonkeyHQ

Premium Web3 hub for the MonkeyHood NFT ecosystem. Dark glassmorphism UI in the spirit of
Apple / Linear / Magic Eden, built with Next.js 15, TypeScript, Tailwind CSS v4, Framer Motion,
Zustand, and Recharts.

## What's real vs. scaffolded

**Fully built and interactive (mock data):**
- Global design system, glass sidebar/topbar shell, mock wallet connect, toast system
- **Monkey Lore Engine** (`/lore`) — search by token ID, simulated AI generation, profile card,
  allies/rivals, comic-style timeline, mission card, continue-story / share / export actions
- **Trait Explorer** (`/traits`) — filter sidebar, rarity grid, detail drawer
- **Treasury Intelligence Center** (`/treasury`) — interactive Recharts area + donut charts, KPIs,
  transactions/governance/funding/AI-insights tabs
- **AI Art Studio** (`/studio`) — prompt/negative-prompt/style/format controls, mock generation,
  gallery actions
- **Robinhood Chain Academy** (`/academy`) — progress tracker, lessons, badges, certificate card

All "AI" and "NFT image" content is deterministic mock data — search for `NOTE:` comments in
`src/app/lore/page.tsx` and `src/app/studio/page.tsx` for the exact spots to wire in a real
OpenAI-compatible completion endpoint and Supabase persistence. NFT art is a generative pixel-art
placeholder (`src/components/lore/pixel-avatar.tsx`) so there are no broken image links — swap in
real token images/IPFS URLs once you have a contract to read from.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Next wiring steps

1. **Wallet**: replace `src/lib/store/wallet-store.ts` with real `wagmi`/`viem` or `ethers.js`
   connectors (the UI in `wallet-connect-button.tsx` already has the modal/menu built).
2. **AI**: point the Lore Engine and Art Studio generation calls at an OpenAI-compatible endpoint
   (chat completions for lore, images for art). Cache results in Supabase.
3. **Supabase**: add `@supabase/supabase-js`, create tables for `lore_profiles`, `art_generations`,
   `treasury_transactions`, `proposals`, `lesson_progress`, and swap the `lib/mock/*` files for
   real queries.
4. **Chain data**: Trait Explorer and Treasury currently use `lib/mock/traits.ts` and
   `lib/mock/treasury.ts` — replace with indexer/subgraph or RPC calls once the NFT contract and
   treasury multisig addresses are known.

## Stack

Next.js 15 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS v4 · Framer Motion ·
Zustand · Recharts · Radix UI primitives · lucide-react · self-hosted Fontsource fonts
(Space Grotesk, Inter, IBM Plex Mono)
