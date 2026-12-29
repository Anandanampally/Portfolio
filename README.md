# Ananda Annampali — Portfolio

A responsive React + TypeScript portfolio built with Vite.

## Run locally

Requirements: Node.js 20.19+ (or a compatible current LTS) and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

The production output is written to `dist/`.

## Where to edit

- `src/data/profile.ts` — name, role, email, social profile URLs, career history, case studies and skills.
- `src/components/Hero.tsx` — hero section layout and content.
- `src/components/Career.tsx` — interactive career timeline.
- `src/components/Projects.tsx` — expandable case studies.
- `src/components/Playground.tsx` — interactive React render demonstration.
- `src/components/Skills.tsx` — skill groups and engineering principles.
- `src/components/Contact.tsx` — contact section.
- `src/styles.css` — all visual styling, responsive behavior and theme variables.

## Add your social links

Open `src/data/profile.ts` and set the two empty values to your actual profile URLs:

```ts
githubUrl: "https://github.com/YOUR_USERNAME",
linkedInUrl: "https://www.linkedin.com/in/YOUR_PROFILE/",
```

The contact section displays the buttons when those values are non-empty. No profile URLs have been guessed.

## Deploy

Push this project to a GitHub repository, then import that repository into Vercel. Use the defaults:
- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`

Every push to the connected production branch can trigger a deployment.

## Content accuracy

The career history and case studies are based on the supplied portfolio HTML and Markdown. Case studies are intentionally anonymized. No unsupported metrics or claims have been added.
