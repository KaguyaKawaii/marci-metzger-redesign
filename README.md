# Marci Metzger Homepage Redesign

A single-page React + Vite + Tailwind CSS redesign created from the public homepage content of marcimetzger.com.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

## Before hiring-test submission

The assignment explicitly requires all original homepage images. The code is complete, but the `/public/images` folder currently contains labeled local placeholders because the source site's image assets could not be downloaded directly from this environment.

Download the images from the original homepage and replace:

- `hero.svg`
- `portrait.svg`
- `gallery-1.svg` to `gallery-6.svg`

If you save them as `.jpg` or `.webp`, update the filenames in `src/App.jsx`.

Also connect the contact form to a real service only if you want it to submit. For an aptitude-test static homepage, front-end behavior is usually sufficient unless the employer specifies otherwise.

## Deploy to Vercel

Import this folder/repository in Vercel. Framework preset should detect **Vite** automatically. Build command: `npm run build`; output directory: `dist`.
