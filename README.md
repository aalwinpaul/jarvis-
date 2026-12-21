# JARVIS AI

A Next.js 15 public landing page and installable Progressive Web App (PWA) for the JARVIS AI workspace project.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Install on Android

1. Open the deployed JARVIS website in Chrome.
2. Wait for the install prompt, then tap **Install app**.
3. If the prompt does not appear, open Chrome's menu and choose **Install app** or **Add to Home screen**.

The app uses a web app manifest, 192px and 512px icons, and a service worker for the app shell. Offline support is limited to cached shell assets; live AI and connected services still require an internet connection.

## Deployment

The project is configured for Vercel. Push changes to `main` to trigger a deployment.

## Product status

The public page describes the JARVIS product direction. It does not imply that every planned AI integration or automation capability is already implemented.
