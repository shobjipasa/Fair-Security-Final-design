# Fair Security & Logistics Services: website frontend

React 19 + Vite + TypeScript. Motion for animation, Lenis for smooth wheel scrolling, React Router for pages.

**Just want to look at it?** Download `Fair-Security-Website.html` and double-click it. It is the whole site in one file (built with `npm run build:standalone`).

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production files in dist/
npm run preview  # serve dist/ locally
npm run build:standalone  # one self-contained file in standalone/index.html, opens with a double-click
```

Node 20 or newer.

## Where things live

- `src/data/content.ts`: every piece of copy, the services, management, partners, gallery and deployment numbers. Shapes follow the current CMS API (`admin.fairsecuritybd.com/api/...`), so the backend pass can replace these constants with fetches.
- `src/data/map.ts`: the generated dot map of Bangladesh and the division pin positions.
- `src/pages/`: Home, About, Services, Service detail, Management, Gallery, Partners, Certifications, Contact, Privacy and terms, 404.
- `src/components/`: nav, footer, dot map, dialogs (lightbox and profile drawer), small shared parts.
- `src/styles/`: `tokens.css` (colours, type, spacing, motion curves), `base.css`, `site.css`, and `finish.css` (the finish layer: glows, eased scrims, loading skeletons, hanging quotes).
- `public/og-image.png`: the 1200×630 link-preview image. `og/make.cjs` regenerates it (`node og/make.cjs`, then screenshot `og/og.html` at 1200×630).

## Before launch

- Images are still loaded from the CMS host. Copy them into `public/` (or keep the CMS) once the backend is settled.
- The contact form validates but does not send anything yet (`data-endpoint=""` in `Contact.tsx`). It tells the visitor so and gives the phone number.
- Four management entries have only a placeholder avatar in the CMS, so the site shows initials until real photos arrive.
- Certificate scans are a marked gap on the Certifications page.
- The Privacy and terms page has marked gaps for the company's own policy and terms.
- Link previews need `og-image.png` live at `https://fairsecuritybd.com/og-image.png`.
- Single-page app: the host must serve `index.html` for every route (Netlify `_redirects`, Vercel rewrites, or Nginx `try_files`).
