# Arizona Logistics Website

A responsive Next.js + React + TypeScript landing page for Arizona Logistics, based on the supplied brand identity.

## Run locally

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

## Quote form

The form posts to `src/app/api/quote/route.ts`. It currently validates the request and logs it on the server as a demo. Before launch, replace the demo handler with an email/CRM integration such as Resend, a CRM API, or your own database.

## Brand assets

The supplied brand guide identifies Crimson Red `#C20506`, Midnight Navy `#051428`, Eurostile Extended typography, and the tagline “MOVE. CONNECT. DELIVER.” The current website uses those values and the supplied rail-terminal imagery/logo treatment.
