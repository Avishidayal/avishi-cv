# avishi-cv

A one-page interactive résumé for **Avishi Dayal**: an Analyst supporting enterprise customers on Citrix CVAD. It's cherry red on white, with serif and script type, falling hearts and petals, a swinging cherry badge and section cards that fade in as you scroll.

## Highlights

- **Falling hearts and petals**: a light canvas animation in the background.
- **Rotating "known for" line** in the hero, plus counting stats.
- **Sections**: a note-card "about me", an experience timeline, projects, skills, education and certifications, languages and hobbies, and an envelope contact card.
- **Résumé download**: the original PDF lives at `public/resume.pdf`.
- **Accessible**: respects `prefers-reduced-motion`, works down to phone width, and has print styles.
- **Small**: plain TypeScript and Vite with no UI framework.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview
```

## Edit the content

All of the content is in [`src/data.ts`](src/data.ts). To change the PDF, replace `public/resume.pdf`.

## Structure

```
index.html
public/resume.pdf
src/
  main.ts    petals canvas, typing rotator, scroll reveal, nav, heart cursor trail
  ui.ts      builds the page from data.ts
  data.ts    résumé content
  style.css  cherry red & white theme
```
