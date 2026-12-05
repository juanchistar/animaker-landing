# AniMaker — Landing Page

Official landing page for **AniMaker**, the Web3 anime-inspired gaming experience within the **BlockMaker** ecosystem on **Soneium**. It showcases the game concept, design documentation, promo video view, and early-access call to action.

**Live:** https://play.blockmaker.xyz

## Tech Stack

- **Framework:** React 18, TypeScript, Vite 5
- **Styling:** Tailwind CSS 3, PostCSS, Autoprefixer
- **Architecture:** Single-page application with built-in EN/ES localization (`src/i18n.tsx`)

## Project Structure

```text
.
├── src/               # React + TypeScript components, i18n, config, and promo views
├── public/            # Static media and assets
├── index.html         # HTML entry point
├── tailwind.config.js # Tailwind CSS configuration
├── tsconfig.json      # TypeScript configuration
└── vite.config.ts     # Vite configuration
```

## Environment Variables

Copy `.env.example` to `.env` and configure:

- `VITE_GAME_STATUS`
- `VITE_PLAY_URL`
- `VITE_CONTACT_EMAIL`

## Local Development

```bash
npm install
npm run dev
```

Additional scripts from `package.json`:

- `npm run build` — Type-check (`tsc -b`) and build for production
- `npm run preview` — Preview the production build locally

## Official Links & Contact

- **Website:** https://play.blockmaker.xyz
- **Ecosystem Portal:** https://blockmaker.xyz
- **Contact:** play@blockmaker.xyz
