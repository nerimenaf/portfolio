# Nerimen Arfaoui – Developer Universe Portfolio
React + Vite + Framer Motion. Projects are planets orbiting you.

## Run
`npm install` · `npm run dev` · `npm run build` (output in `dist/`)

## Deploy to Vercel
Push to GitHub → Import in Vercel (framework: Vite, build `npm run build`, output `dist`). `vercel.json` makes direct links like `/projects/area7` work.

## Add a project
1. Put an image in `public/projects/` (optional, e.g. `/projects/new.png`).
2. Add an object to `src/data/projects.js` (copy an existing one; set `category`, `orbit` 1–3, `github`, `demo`, `image`).
3. Save. It appears in the universe, grid, filters and `/projects/<id>` automatically.
`"#"` or empty URLs hide the GitHub button and show "Coming soon" for the demo.

## Edit your info
- `src/data/profile.js` name, role, tagline, about, timeline
- `src/data/socials.js` email, LinkedIn, GitHub
- `src/data/skills.js` skills · `src/data/projects.js` projects
- `index.html` page title, description, Open Graph
