# Coffee Atlas

A mobile-friendly coffee directory for Klang, Selangor. Compare cafés with ranked cards, filters, and map links.

## Stack

- Vite
- React
- Plain CSS

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000/](http://localhost:3000/).

## Production build

```bash
npm run build
npm run preview
```

## Data note

Ratings and review counts are manual public-listing snapshots, not live API data. Each card includes a last-checked date and source note.

## Deploy

- Build command: `npm run build`
- Output directory: `dist`
- SPA rewrites are configured in `vercel.json`
