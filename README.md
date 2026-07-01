# Portfolio

A personal portfolio for a Generative AI Developer — showcasing projects, skills,
and experience with an interactive, motion-rich UI.

Built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind
CSS v4**, and **three.js** (via `@react-three/fiber` + `drei`) for the WebGL hero
constellation. Animations use **framer-motion**. The app is dark-mode only.

## Highlights

- Interactive 3D "neural zodiac constellation" hero (WebGL), with a graceful 2D
  fallback for reduced-motion, unsupported, or low-power devices.
- Animated skills orbit, project detail modals, and scroll-reveal sections.
- Working contact form powered by [Web3Forms](https://web3forms.com) (no backend).
- SEO-ready: dynamic Open Graph image, sitemap, robots, and web manifest.
- Accessibility- and performance-conscious: reduced-motion support, focus
  management, gated/paused canvases, and DPR caps.

## Getting started

Requirements: **Node.js 20+**.

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables
cp .env.example .env.local
#    then edit .env.local (see "Environment variables" below)

# 3. Run the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command         | Description                                     |
| --------------- | ----------------------------------------------- |
| `npm run dev`   | Start the development server (hot reload).       |
| `npm run build` | Create a production build.                       |
| `npm run start` | Serve the production build (run `build` first).  |
| `npm run lint`  | Run ESLint.                                      |

## Environment variables

Configure these in `.env.local` (see `.env.example` for the template). Both are
`NEXT_PUBLIC_*`, so they are exposed to the browser.

| Variable                    | Required   | Purpose                                                                                                                                                                     |
| --------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`      | Yes (prod) | Your deployed site URL, no trailing slash. Used for OG images, canonical URLs, sitemap, and robots. Falls back to `https://example.com` in development.                      |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Yes        | Web3Forms access key that powers the contact form. Get a free key at [web3forms.com](https://web3forms.com) — enter your email and the key is emailed to you. It is a public access key (safe to expose client-side). |

Without a valid `NEXT_PUBLIC_WEB3FORMS_KEY`, the contact form UI works but
submissions will not be delivered.

## Customizing content

All site content (profile, projects, skills, experience, socials) lives in
[`src/data/content.ts`](src/data/content.ts). Update it with your own details —
replace the placeholder name, email, social handles, and project links.

## Tech stack

- **Framework:** Next.js 15 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS v4
- **3D / WebGL:** three.js, @react-three/fiber, @react-three/drei
- **Animation:** framer-motion
- **Icons:** lucide-react, simple-icons
- **Forms:** Web3Forms

## Deployment

Deploy on any platform that supports Next.js (e.g. Vercel). Set
`NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_WEB3FORMS_KEY` in the platform's
environment variable settings before building.
