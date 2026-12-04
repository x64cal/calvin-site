# calvin-site

My personal site: resume, projects, milestones, and notes. Built with Next.js, hosted on GitHub Pages.

## Run it locally

1. Install Node.js 20 or newer.
2. In this folder, run `npm install`.
3. Run `npm run dev` and open http://localhost:3000.

## Add things

Everything lives in `content/` as markdown files. Copy an existing file, rename it, and edit the top part.

**New project** in `content/projects/my-project.md`:

```
---
title: My project
date: 2027-02-01
summary: One sentence about what it is.
type: tech        (tech or clinical)
status: active    (active, shipped, paused, or idea)
tags: [Swift, Python]
link: https://github.com/...   (optional)
---

Write about it here. Use ## for headings and - for bullets.
```

**New milestone** in `content/milestones/emt-license.md`. `status` is `done`, `in progress`, or `planned`:

```
---
title: Wisconsin EMT license
date: 2027-06-01
status: done
summary: Passed the NREMT.
---
```

**New note** in `content/blog/my-note.md`: same format as a project, minus `type` and `status`.

Projects show up on the home page and the Projects page as an ER-style tracking board. `type` sets the Tech or Clinical label and `status` sets the colored dot.

To change a milestone from planned to done, edit its `status` line.

## Edit your info

`lib/site.ts` holds your name, email, LinkedIn, the SBAR handoff on the home page, certifications, experience, education, and skills.

To add a downloadable resume, put a file named `resume.pdf` in `public/`. The download button shows up on its own.

## Put it online (GitHub Pages)

1. Create a new repo on GitHub, for example `calvin-site`.
2. Push this folder to it:
   ```
   git init
   git add .
   git commit -m "First version"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/calvin-site.git
   git push -u origin main
   ```
3. On GitHub, go to the repo's **Settings > Pages**, and under **Source** pick **GitHub Actions**.
4. Every push to `main` rebuilds the site. It shows up at `https://YOUR-USERNAME.github.io/calvin-site/`.

## Custom domain later

1. Buy the domain (Cloudflare, Namecheap, or Porkbun all work).
2. In **Settings > Pages**, enter the domain under **Custom domain** and follow GitHub's DNS steps.
3. In `.github/workflows/deploy.yml`, change `BASE_PATH: /${{ github.event.repository.name }}` to `BASE_PATH: ""`.
