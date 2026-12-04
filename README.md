# AniMaker Landing — play.blockmaker.xyz

Landing page for **AniMaker**, the persistent anime 3D strategy game on Soneium (BlockMaker ecosystem).
Stack: **Vite + React + TypeScript + Tailwind CSS**. EN by default with ES/EN switcher (saved in localStorage).

## Run locally
Requires Node 18+.
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build -> dist/
npm run preview
```
> Windows PowerShell: if `npm` is blocked by execution policy, use `npm.cmd install` / `npm.cmd run dev`, or run from CMD.

## Configuration
Copy `.env.example` to `.env.local` (or set them in Vercel → Project → Environment Variables):

| Variable | Default | Description |
|---|---|---|
| `VITE_GAME_STATUS` | `early` | `early` = Early Access, `season1` = Season 1 live |
| `VITE_PLAY_URL` | `https://playani.blockmaker.xyz` | Target of all Play CTAs |
| `VITE_CONTACT_EMAIL` | `play@blockmaker.xyz` | Footer contact |

Texts live in `src/i18n.tsx`, links in `src/config.ts`, logo in `public/animaker-logo.jpg`.

## Structure
```
public/animaker-logo.jpg
src/App.tsx      # all sections (Navbar, Hero, World, Resources, Ecosystem, CTA, Footer)
src/i18n.tsx     # EN/ES dictionaries + provider
src/config.ts    # URLs and game status
vercel.json
```

## Push to GitHub
```bash
git init
git add .
git commit -m "AniMaker landing"
git branch -M main
git remote add origin https://github.com/<user>/animaker-landing.git
git push -u origin main
```

## Deploy on Vercel
1. vercel.com → **Add New Project** → import the GitHub repo (framework auto-detected: Vite).
2. Build `npm run build`, output `dist` (already in `vercel.json`). Add env vars if needed.
3. **Settings → Domains** → add `play.blockmaker.xyz`, then create in your DNS a `CNAME play → cname.vercel-dns.com`.

Or via CLI: `npm i -g vercel && vercel --prod`.
