# Esraa Ghneem | Portfolio

A calm, soft-toned portfolio with light and dark modes, built with **React, TypeScript, Vite, Tailwind CSS and Framer Motion**.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build and publish

```bash
npm run build      # outputs to /dist
npm run preview    # test the production build locally
npm run lint       # check the code
```

**GitHub Pages** (your current setup): `npm run deploy`
**Netlify / Vercel / Cloudflare Pages**: connect the repo, build command `npm run build`, output folder `dist`.

The build uses relative paths, so it works on any static host without extra settings.

## Edit your content

| What | Where |
| --- | --- |
| Projects, screenshots and links | `src/data/projects.ts` |
| Experience and training (add dates with `period`) | `src/data/experiences.ts` |
| Skills | `src/data/skillCategories.ts` |
| Languages | `src/data/languages.ts` |
| Certificates (section stays hidden while empty) | `src/data/certificates.ts` |
| Name, email, phone, GitHub, LinkedIn | `src/data/profile.ts` |
| Hero text, About text, contact details | `src/components/Hero.tsx`, `About.tsx`, `Contact.tsx` |
| Colors (light and dark) | `src/index.css` (the `:root` and `.dark` blocks) |
| CV file | replace `public/Esraa_Ghneem_CV.pdf` (keep the same name) |
| Photo | replace `src/assets/profile.webp` |

Add a `liveUrl` to a project and a "Live demo" button appears automatically. To add a project (for example NOOR Quran), copy an object in `projects.ts`; it appears in the grid and in the filters.

A `404.html` page is included for GitHub Pages and Netlify.

## Make the contact form send real emails

1. Create a free form at [formspree.io](https://formspree.io) and copy its id.
2. Copy `.env.example` to `.env` and set `VITE_FORMSPREE_ID=your_id`.
3. For GitHub Pages, build with the variable set: `VITE_FORMSPREE_ID=your_id npm run deploy`.

Without an id, the form opens the visitor's email app with the message filled in.

## Before you publish

- Add the **NOOR Quran** project to `src/data/projects.ts` (repository link, real technologies, features and screenshots).
- Add real certificates to `src/data/certificates.ts` if you have any.
- Add dates for the training in `src/data/experiences.ts` (`period`) if you want them shown.
- Update your CV so it matches the site, then replace `public/Esraa_Ghneem_CV.pdf`.
- Check that your LinkedIn link in `src/data/profile.ts` opens correctly.
