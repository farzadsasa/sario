# Maison Offre — Next.js Storefront

A contemporary fashion storefront built with Next.js 16, React 19, and Tailwind CSS v4.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the store.

## Project structure

```
├── app/
│   ├── layout.tsx       # Root HTML shell, fonts, global CSS
│   ├── page.tsx         # Storefront home page
│   └── globals.css      # Tailwind v4 + CSS custom properties
├── public/              # Static assets
├── next.config.ts       # Next.js config (includes relay rewrite)
├── postcss.config.mjs
└── eslint.config.mjs
```

## Tech stack

- **Next.js 16** (App Router)
- **React 19**
- **Tailwind CSS v4**
- **TypeScript 5**
