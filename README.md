# ZEVQIA Technologies website
Brand: ZEVQIA Technologies — Engineering Beyond Boundaries. Stack: React + TypeScript + Vite + Tailwind CSS + React Router + Framer Motion + Lucide.

## Run
Install Node.js 18+, then:
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # production build in dist/

## Edit content
Most text lives in `src/data/site.ts` (products, areas, steps, values). Add a product there and it appears on Home and Products automatically. Colors are in `tailwind.config.js`.

## Forms
Create a free form at formspree.io, copy `.env.example` to `.env`, set `VITE_FORM_ENDPOINT=<your URL>`. On Netlify/Vercel add it as an environment variable. Without it the forms validate but say they are not connected.

## Deploy
Netlify or Vercel: import the project (or push to GitHub), build command `npm run build`, output `dist`. Routing fallbacks are already included (`public/_redirects`, `vercel.json`).
Before launch replace `YOUR-DOMAIN.com` in `index.html`, `public/robots.txt`, `public/sitemap.xml`.
