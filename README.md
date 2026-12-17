# Denis Lop — Creative Lab

Portfolio landing page for interactive projects, free browser tools, and experiments by **Denis Lop**.

**Intended live URL:** [https://denislopdev.github.io/](https://denislopdev.github.io/)

## Local development

```bash
npm install
npm run dev
```

Dev server: `http://127.0.0.1:3847`

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

1. Create a **public** repository named exactly `denislopdev.github.io`.
2. Push this project to that repository’s `main` branch.
3. In the repo: **Settings → Pages → Source = GitHub Actions**.
4. The workflow in `.github/workflows/pages.yml` builds and publishes on every push to `main`.

## Stack

Vite · React · TypeScript · Tailwind CSS · shadcn/ui

## Projects featured

Local Friends, CASI Interactive House, Mixy, Radio.Mixy, Online Players, Image Cleaner, 2039 Tools, StayVisible, Live Trends, 45 Seconds Chat, Maya Personal AI Blueprint.

## Auto-updating projects

The site loads public repositories from GitHub at runtime (`api.github.com/users/denislopdev/repos`).
Featured cards stay curated in `src/data/projects.ts`. New public, non-fork repos appear automatically.
The portfolio repo itself (`denislopdev.github.io`) is excluded.
