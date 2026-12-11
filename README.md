# Academic Portfolio

A clean, static HTML/CSS/JS academic portfolio modeled after **AcademicPages / Minimal Mistakes** (`erfanpanahi.github.io`), ready to open locally or deploy directly to GitHub Pages with zero build tools.

## Structure

- `index.html` — Portfolio homepage (animated typing hero, About me, Research Interests, Experiences)
- `education.html` — Education timeline, GPAs, thesis, advisor, and honors
- `cv.html` — CV download table
- `transcript.html` — Transcript download tables
- `sitemap.html` — Sitemap page
- `assets/css/styles.css` — Layout, typography, responsive two-column grid, and components
- `assets/js/main.js` — GreedyNav overflow menu, mobile Follow popover, and animated typing hero
- `assets/images/avatar.svg` — Placeholder profile picture
- `files/` — Folder for your CV and transcript PDFs

## Quick Customization

1. **Profile Photo:** Replace `assets/images/avatar.svg` with your own photo (e.g. `assets/images/photo.jpg`) and update the `<img>` `src` in each HTML file.
2. **Name, Bio & Links:** Find and replace `Your Name`, `City, Country`, `youremail@example.com`, and `yourusername` across the HTML files.
3. **Animated Hero Lines:** Edit the `data-typing-lines` attribute in `index.html` (separate multiple rotating phrases with `|`).
4. **CV & Transcript PDFs:** Drop your PDFs into `files/` and match their filenames in `cv.html` and `transcript.html`.

## Deploying to GitHub Pages

1. Create a public GitHub repository named `<yourusername>.github.io`.
2. Push the contents of this folder to the `main` branch.
3. In repository **Settings → Pages**, set **Source** to `Deploy from a branch` (`main` / `/ (root)`).
4. Your site will be live at `https://<yourusername>.github.io/`.
