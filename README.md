# zain.build

My personal site: one page that lists the projects I'm working on, with a picture, a short description, links and a few GitHub stats for each.

It is built with [Astro](https://astro.build) and published to GitHub Pages at [zain.build](https://zain.build).

## Run it

You need Node 22.12 or newer.

```sh
npm install
npm run dev
```

The site is then at `http://localhost:4321`. `npm run build` writes the finished site to `dist/`.

## Add a project

1. Put a picture in `src/assets/projects/`. It is shown at 16:10, so 1600×1000 works well.
2. Add an entry to `src/data/projects.ts`. Set `repo` only when the repository is public, and `site` only when there is something to visit. For private repositories, set `stats` with custom label/value pairs to show at the bottom of the patch.
3. Give it a `priority`: 1 is the top tier, then 2, 3 and so on. Lower numbers come first and get the wider patch when they share a row with a higher number. Projects in the same tier appear in the order they're listed in the file. The layout rules are in `src/lib/quilt.ts`.

Name, role and social links are in `src/data/profile.ts`.

## GitHub stats

The last-updated date, commit count and language come from the GitHub API when the site is built (`src/lib/github.ts`). They are cached for an hour in `node_modules/.cache/` so the dev server doesn't run into the rate limit. Set `GITHUB_TOKEN` if you do hit it.

## Deploy

Every push to `main` builds and publishes the site (`.github/workflows/deploy.yml`). The same workflow also runs once a day so the stats stay current.

GitHub pauses scheduled workflows in a repository with no activity for 60 days. If that happens, turn the workflow back on from the Actions tab.
