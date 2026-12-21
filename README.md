# JARVIS AI

JARVIS is an evolving AI workspace project designed to bring research, reasoning, coding, data analysis and productivity workflows into one coherent experience.

## Public website

The public landing page is built with the Next.js App Router and deployed on Vercel.

- Production site: https://jarvis-nine-tan.vercel.app
- GitHub repository: https://github.com/aalwinpaul/jarvis-

## Run locally

Requirements: Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm start
```

## Search indexing

The site exposes:
- `/robots.txt` — crawler guidance and sitemap location.
- `/sitemap.xml` — canonical public URL.
- Metadata, canonical URL, Open Graph and Twitter card metadata.
- SoftwareApplication JSON-LD structured data.

Search engines decide independently whether and when to index the website. Google Search Console ownership verification and sitemap submission are still required for direct monitoring.

## Project principles

- Clarity and useful outputs.
- Verification of important information.
- Human control over consequential actions.
- Modular integrations and transparent workflows.

JARVIS is under active development. The public landing page describes the project's direction and does not imply that every capability listed is already available in a production application.
