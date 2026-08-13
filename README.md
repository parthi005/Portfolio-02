# Parthiban S — Electrical & Electronics Engineering Portfolio

A dark, animated, single-page portfolio built with React, Vite, Framer Motion,
Three.js and tsparticles (Particles.js successor).

---

## 1. Run it locally

You need [Node.js](https://nodejs.org) 18 or newer installed.

```bash
cd parthiban-portfolio
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`). The dev server
hot-reloads as you edit files.

To build a production bundle:

```bash
npm run build     # outputs to dist/
npm run preview   # serve the production build locally to sanity-check it
```

> **Note on this delivery:** this project was generated in an offline
> sandbox with no access to the npm registry, so `npm install` / `npm run
> build` could not be run here to verify compilation. Everything was
> written carefully by hand and double-checked for consistent imports, but
> please run `npm install && npm run build` yourself as the first step —
> see the Troubleshooting section below if anything comes up.

---

## 2. Adding your photo

1. Drop your photo in `public/assets/profile.jpg` (square, 500×500px or
   larger works best — it's cropped into a circle).
2. That's it — `src/data/personalInfo.js` already points to
   `/assets/profile.jpg`. Until you add the file, the About section shows a
   monogram fallback instead of a broken image.

## 3. Adding your resume

1. Drop your PDF in `public/assets/Parthiban_S_Resume.pdf` (or update the
   filename in `src/data/personalInfo.js` → `resumePath`).
2. The Resume section's Download/View buttons and embedded preview all read
   from that same path automatically.

## 4. Editing projects

Open `src/data/personalInfo.js` and edit:

- `featuredProject` — the large showcase project. Fill in `overview`,
  `problemStatement`, `proposedSolution`, `technologies` (array of strings),
  `contribution`, and `results`.
- `additionalProjects` — an array of `{ title, category, description }`.
  Replace the `"Coming Soon"` placeholders as your Final Year Project and
  Mini Project take shape. Add more objects to the array for extra
  projects — the grid in `src/sections/Projects.jsx` lays them out
  automatically.

## 5. Editing skills

Also in `src/data/personalInfo.js`, edit `skillGroups`. Each skill is:

```js
{ name: 'PLC', status: 'Learning' }
```

`status` must be one of `'Familiar'`, `'Developing'`, or `'Learning'` — these
map to the three color-coded tags. Add or remove skills/groups freely; the
Skills section renders whatever is in the array.

## 6. Adding certifications or achievements

There's no separate certifications array yet — add real, confirmed items to
`achievements` in `src/data/personalInfo.js`:

```js
export const achievements = [
  { title: 'Smart India Hackathon 2026 — Finalist', description: 'Add real detail here.', year: '2026' },
];
```

The Achievements grid in `src/sections/Experience.jsx` renders whatever is
in this array and shows a "none added yet" placeholder when it's empty. For
a dedicated **Certifications** section, duplicate this pattern: add a
`certifications` array to the data file, and a small grid in
`src/sections/Experience.jsx` (or a new section file) that maps over it the
same way `achievements` does.

## 7. Editing experience & industrial exposure

Same file — `experience` (VVDN Technologies internship) and
`industrialExposure` (hydroelectric station visit) are plain objects with
placeholder strings and arrays. Replace the bracketed placeholders with your
real details.

## 8. Running locally — quick reference

```bash
npm install
npm run dev
```

## 9. Deploying

### Vercel
1. Push this project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) → New Project → import the repo.
3. Framework preset: Vite. Leave build command (`npm run build`) and output
   directory (`dist`) as detected. Deploy.

### Netlify
1. Push to GitHub.
2. [app.netlify.com](https://app.netlify.com) → Add new site → Import from
   Git → select the repo.
3. Build command: `npm run build`. Publish directory: `dist`. Deploy.

### GitHub Pages
1. In `vite.config.js`, set `base: '/your-repo-name/'` (unless deploying to
   a `username.github.io` root repo, in which case leave it as `/`).
2. `npm run build`.
3. Deploy the `dist` folder — easiest via the `gh-pages` package:
   ```bash
   npm install -D gh-pages
   ```
   Add to `package.json` scripts: `"deploy": "gh-pages -d dist"`, then run
   `npm run build && npm run deploy`.
4. In your repo's Settings → Pages, set the source to the `gh-pages` branch.

---

## 10. Troubleshooting

**`npm install` fails / peer dependency errors**
Delete `node_modules` and `package-lock.json` if present, then
`npm install` again. Make sure you're on Node 18+ (`node -v`).

**Blank white page in the browser**
Open the browser console (F12). Almost always a JS error will be printed
there with a file/line — that's the fastest way to find the problem.
Common causes: a typo in `src/data/personalInfo.js` (e.g. a missing comma
in an array) will break every section that imports from it.

**3D hero visualization doesn't show / console error mentioning `three`**
Confirm `three` installed correctly: `npm ls three`. If it's missing, run
`npm install three@^0.164.1` directly.

**Particle background doesn't show**
Confirm both `@tsparticles/react` and `@tsparticles/slim` installed:
`npm ls @tsparticles/react @tsparticles/slim`. Both are required —
`@tsparticles/slim` is the particle engine bundle that gets loaded in
`src/components/ParticlesBackground.jsx`.

**Icons missing / import errors from `lucide-react`**
Run `npm ls lucide-react` to confirm it installed. If an individual icon
name doesn't exist in your installed version, check
[lucide.dev/icons](https://lucide.dev/icons) for the current export name
and update the `import { ... } from 'lucide-react'` line in the relevant
file (`src/sections/Engineering.jsx`, `CareerGoals.jsx`, `Contact.jsx`, or
`src/sections/Footer.jsx`).

**Animations feel janky on mobile**
The Three.js hero and particle background both automatically reduce
particle count and pixel ratio under 768px width. If it's still heavy on a
specific device, lower `particleCount` in
`src/components/ElectricalHero3D.jsx` and the `number.value` fields in
`src/components/ParticlesBackground.jsx`.

**Resume preview shows "not available" even after adding the PDF**
Some mobile browsers don't render embedded PDFs via `<object>`. The
Download and View buttons still work regardless — that's the reliable path.

**Contact form doesn't send anything**
By design — there's no backend. Submitting opens the visitor's email
client via a `mailto:` link addressed to your email with their message
pre-filled. To collect submissions directly, wire the form in
`src/sections/Contact.jsx` to a service like Formspree, or your own
serverless function, and replace the `mailto` logic in `handleSubmit`.

---

## Project structure

```
src/
├── components/     # Reusable pieces: Navbar, 3D hero, particles, power-flow diagram
├── sections/        # One file per page section (Hero, About, Skills, ...)
├── data/
│   └── personalInfo.js   # ← Edit this file for all content changes
└── styles/
    └── index.css    # Design tokens (colors, type) + global styles

public/
└── assets/          # Add profile.jpg and Parthiban_S_Resume.pdf here
```
