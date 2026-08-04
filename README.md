# Ashline

Premium, mobile-first marketing site for **Ashline** — a luxury barbershop brand. Built with **React**, **Vite**, **TypeScript**, and **Tailwind CSS** v4, with subtle motion via **Framer Motion**.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

For GitHub Pages, the base path must match the repository name. The included GitHub Action sets `BASE_URL` automatically during `npm run build`.

## GitHub Pages (deploy from branch)

This repo ships a workflow that builds the site and publishes the static output to the **`gh-pages`** branch (`.github/workflows/deploy-pages.yml`).

1. Push the default branch (`main`) to GitHub.
2. In the repository: **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Choose branch **`gh-pages`**, folder **`/ (root)`**, then save.

After the workflow runs, the site is available at `https://<your-username>.github.io/<repository-name>/` (for example `https://astridbonoan.github.io/AshlineBarbershop.io/`).

You can also trigger a deploy manually from the **Actions** tab (**Build and deploy GitHub Pages** → **Run workflow**).
