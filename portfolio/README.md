# Luis Diego Flores — Static Portfolio

A zero-framework, static HTML/CSS/vanilla-JS portfolio site reflecting my latest Mid-Level Software Engineer CV (Python, ML inference pipelines, Docker/NVIDIA GPU, AWS, Kubernetes).

No React, Node.js, or build step required.

## Files
- `index.html` — Semantic page content
- `styles.css` — Dark/light theme, responsive grid, print-friendly styles
- `script.js` — Theme toggle (`localStorage`), mobile menu toggle, footer year

*(The repo-root `firebase.json` points Firebase Hosting to `"public": "portfolio"`.)*

---

## Preview Locally

From the repository root (`/Users/ldiegoflores/Code/D13GO-FG`):

```bash
python3 -m http.server 8000 --directory portfolio
```

Then open `http://localhost:8000` in your browser.

---

## Deploy Option 1: Redeploy to Existing Firebase Hosting (`flores-diego-cv.web.app`)

From the repository root (`/Users/ldiegoflores/Code/D13GO-FG`), if you still have access to the Firebase account that owns `flores-diego-cv`:

```bash
npm install -g firebase-tools
firebase login
firebase use flores-diego-cv
firebase deploy --only hosting
```

*(If `firebase use` asks for a project ID, run `firebase projects:list` to confirm the exact ID and replace `flores-diego-cv`.)*

---

## Deploy Option 2: GitHub Pages

You can also deploy the `portfolio/` directory to GitHub Pages via a GitHub Actions workflow, or copy its contents to a dedicated `D13GO-FG.github.io` repository if you prefer auto-deploy at `https://d13go-fg.github.io/`.
