# Pandey Auto Centre Website

Next.js App Router, TypeScript and Tailwind website for Pandey Auto Centre.

## Run locally

```bash
npm install
npm run dev
```

Production validation:

```bash
npm run build
```

## Structure

- `src/config/business.ts` - Business identity and verified NAP
- `src/data/catalog.ts` - Brands, models and part categories
- `src/data/locations.ts` - Active location landing page data
- `src/components/` - Reusable SEO and conversion components
- `src/app/[slug]/` - Static Ballia location landing pages
- `src/app/sitemap.ts` - XML sitemap
- `src/app/robots.ts` - Crawl rules
