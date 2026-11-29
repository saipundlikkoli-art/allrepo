# Shree Sai Bricks Industry: Bricks Industry

Next.js 14 + TypeScript + Tailwind CSS + Framer Motion.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

All content and colors are in `lib/site.ts`.

## Deploy on Vercel

1. Push this folder to GitHub (or run `npx vercel` here).
2. Vercel > Add New Project > import it. Framework is detected as Next.js, `vercel.json` is included.
3. If the repo holds all 5 sites, set **Root Directory** to this site's folder.
4. After adding your real domain, set `NEXT_PUBLIC_SITE_URL` (see `.env.example`) so canonical URLs, sitemap and Open Graph use it. Redeploy.
5. Submit `<your-domain>/sitemap.xml` in Google Search Console.

SEO included: title/description/keywords, Open Graph + Twitter image, canonical URLs, sitemap.xml, robots.txt, LocalBusiness + FAQ JSON-LD, favicon, apple icon, web manifest.
