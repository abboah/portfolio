# Portfolio

Festus Abboah's personal portfolio, built with React, TypeScript, Tailwind CSS
and Vite.

Live: https://festus-abboah-portfolio.vercel.app

## Run it

```
npm install
npm run dev
```

`npm run build` checks types and writes the site to `dist/`.

## Update the content

Nearly everything is in `src/App.tsx`:

| What | Where |
|---|---|
| Availability, contract line, stack, links | Constants at the top |
| Case studies | `featured` |
| Other projects | `more` |
| Colours and fonts | `src/index.css` |
| CV | `public/Festus_Abboah_CV.pdf` |

`vercel.json` sends every path to `index.html`, so pages such as `/work` load
directly.
