# Nahidul Islam — Portfolio

Built with Astro, Tailwind CSS and GSAP. It is a static site.

## Run on your computer

Double-click `start-local.bat`, or run `npm install` then `npm run dev` and open http://localhost:4321.

## Edit

| What | File |
| --- | --- |
| Name, email, phone, social links, form key | `src/data/site.ts` |
| Headlines and text | `src/data/content.ts` |
| Projects | `src/data/projects.ts` |
| Work history | `src/data/experience.ts` |
| Skills and education | `src/data/skills.ts` |

After changing your name run `npm run og` to rebuild the social preview image.

## Live site (GitHub Pages)

https://dipto7.github.io/dipto-portfolio/

Every push to `main` publishes the site (see `.github/workflows/deploy.yml`).

## Other option: Vercel

1. Create an empty repository on GitHub.
2. In this folder run:
   ```
   git init
   git add .
   git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
   git push -u origin main
   ```
3. On vercel.com choose "Add New > Project", import the repository and press Deploy.

GitHub Pages also works, but needs extra setup (`site` and `base` in `astro.config.mjs`), so Vercel is easier.
