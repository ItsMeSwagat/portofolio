# Portfolio

Next.js (App Router) + Tailwind v4. All copy lives in `src/data/site.ts`.

```
npm run dev     # http://localhost:3000
npm run build
```

Contact form posts to `/api/contact`, which validates and forwards to Formspree
(override with `FORMSPREE_URL` in `.env.local`).
