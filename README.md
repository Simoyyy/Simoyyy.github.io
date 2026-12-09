# Zul Fadli Shafiq – Portfolio

Next.js + TypeScript + Tailwind, purple theme, static export (free hosting).

## Run it
    npm install
    npm run dev        # http://localhost:3000
    npm run build      # creates the static site in /out

## Update content (no code needed)
Everything lives in `data/profile.ts`:
- **New certificate** -> add an object to `certificates` (it appears automatically; filter buttons build from the `tags`)
- **New project** -> add an object to `projects`
- Remove an item from `inProgress` once you finish that course

## Add your files (put in /public)
- `profile.jpg`  your photo (falls back to your initials if missing)
- `cv.pdf`       your CV (Download CV button)
- `helplink.png` HelpLink screenshot, then set `image: "/helplink.png"` for the project

## TODO before publishing
- Add your LinkedIn URL in `data/profile.ts` (buttons appear automatically)
- HelpLink `github` / `demo` links and a screenshot
- Check the Borneo InTEX name against your certificate

## Deploy free
- **Vercel/Netlify:** import the GitHub repo, done.
- **GitHub Pages:** build with `NEXT_PUBLIC_BASE_PATH=/your-repo-name npm run build`, publish the `out` folder.
