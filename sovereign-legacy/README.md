# Sovereign Legacy

A self-custodial **digital legacy vault** — securely preserve and pass on your assets,
credentials, documents, and final wishes. Built local-first, and designed to be anchored to
the **Internet Computer (Swiss subnet)** when it is ready to ship.

This is a fresh, third-generation build focused on a strong hero + introduction and a clean,
extensible layout.

## Stack

- Vite + React + TypeScript
- Tailwind CSS v4
- Static output (`dist/`) — drops cleanly into an ICP asset canister later

## Develop

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check + production build to dist/
npm run preview  # preview the production build
```

## Status / next steps

- [x] Hero section + introduction + principle cards + CTA
- [ ] Replace placeholder introduction copy with the finalized text
- [ ] Wire up ICP (dfx project, asset canister for the frontend, backend canister for vault logic)
- [ ] Target the Swiss subnet at deploy time
