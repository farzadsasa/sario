# Data Relay

A lightweight Next.js proxy layer that transparently forwards requests to an upstream collector.

## How it works

Any request to `/ingest/*` is rewritten and forwarded to the upstream host defined in `next.config.ts`. The browser never communicates with the origin directly — all relay traffic flows through this Next.js server.

```
Client  →  /ingest/<path>  →  Next.js rewrite  →  176.124.221.33:35938/<path>
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the informational UI.

## Project structure

```
data-relay/
├── app/
│   ├── layout.tsx       # Root HTML shell, fonts, global CSS
│   ├── page.tsx         # Static informational UI (no runtime behaviour)
│   └── globals.css      # Tailwind v4 + CSS custom properties
├── public/              # Static assets
├── next.config.ts       # Rewrite rule — the actual relay logic lives here
├── postcss.config.mjs   # Tailwind v4 PostCSS plugin
└── eslint.config.mjs    # ESLint flat config (v9)
```

## Relay configuration

Edit the `rewrites()` block in `next.config.ts` to change the upstream target:

```ts
{
  source: "/ingest/:path*",
  destination: "http://<your-upstream>:<port>/:path*",
}
```

## Tech stack

- **Next.js 16** (App Router)
- **React 19**
- **Tailwind CSS v4**
- **TypeScript 5**
