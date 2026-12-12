# NEXORA

A bilingual Persian/English chess puzzle platform. Discover puzzles, create positions, and analyze FEN/PGN games.

## Stack
- Next.js App Router + React + TypeScript
- Tailwind CSS foundation with custom responsive design system
- Lucide icons
- Planned chess layer: chess.js + Stockfish WebAssembly

## Getting started
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Current milestone
The first UI foundation includes:
- Responsive dashboard
- Persian RTL / English LTR toggle
- Dark / light theme toggle
- DISCOVER, CREATE and SOLVE navigation surfaces
- NEXORA PULSE quick bar

## Roadmap
1. Interactive chessboard and puzzle browsing
2. FEN validation and PGN parsing
3. Stockfish WebAssembly analysis
4. Authentication, profiles and persistent puzzle progress
5. Admin tools and moderation
6. PWA install and offline app shell

## Product principles
- Coins are non-cash, non-transferable in-app points in the MVP.
- Chess analysis should primarily run locally in the browser with Stockfish WASM; external public APIs are optional fallbacks, not a guaranteed production dependency.
- Keep secrets on the server. Never commit API keys or credentials.
