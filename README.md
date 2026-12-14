# BHM Entrepreneurship Portal

A study portal for Pokhara University BHM Semester V, **MGT 312 Fundamentals of Entrepreneurship**. It publishes the textbook *Fundamentals of Entrepreneurship: A Hospitality and Tourism Perspective* (Prem N. Gaire) one page per syllabus subunit, with downloads, Nepal tourism cases, answered PU past questions, MCQ quizzes and interactive tools. It works offline as an installable web app (PWA).

Built with Astro 7 (static output), TypeScript, Tailwind CSS 4 and Preact islands.

## Quick start

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # static site in dist/
npm run preview    # serve dist/
npm run check      # type-check .astro and .ts files
```

Node 22 or newer is required.

## Where things live

| Path | What it is |
|---|---|
| `src/config/site.ts` | **The one place to change** site name, URL, base path and AdSense settings |
| `src/data/syllabus-map.json` | 7 chapters × 50 subunits, with slugs and URLs (Unit 8 merged into Chapter 1) |
| `src/content/book/` | Textbook pages generated from the Word manuscript (`npm run book`). Don't edit these by hand |
| `src/content/additions/` | Hand-written sections added to subunit pages (see `docs/textbook-additions.md`) |
| `src/content/extras/` | Preface, glossary, sample business plan, model papers and other back matter |
| `src/data/cases.ts` | Seven illustrative "Exotic Tourism in Nepal" venture cases |
| `src/data/past-questions.json` | PU past questions (Spring 2021 – Fall 2025) with answer outlines and subunit links |
| `src/data/quizzes/` | MCQ banks; `authored/` holds hand-written questions |
| `src/components/HimalayaScene.astro` | The sunrise mountain illustration used for the banners, page backdrop and footer |
| `src/islands/` | Interactive tools: Venture Map, Quiz, Feasibility Calculator, Business Canvas, Pitch Simulator, Flashcards |
| `public/downloads/` | Generated PDFs and slides (`npm run downloads`) |
| `public/sw.js` | Service worker for offline use |

## Regenerating content

Source materials live in `_source_materials/` (gitignored, not published).

```sh
npm run book                           # Word manuscript → src/content/book, extras, images
python3 scripts/build_quiz_bank.py     # glossary + tables + authored → src/data/quizzes/chapter-N.json
npm run downloads                      # merge Unit 1 + Unit 8 slides, then notes, slides, case briefs, past-question PDFs → public/downloads
```

`npm run downloads` needs LibreOffice and a Python virtual environment:

```sh
python3 -m venv .venv-downloads
.venv-downloads/bin/pip install -r scripts/requirements-downloads.txt
```

`scripts/merge_ch1_slides.py` folds the Unit 8 (Emerging Issues) slides into the Chapter 1 deck, fills four image placeholders with Pixabay photos (kept in `_source_materials/Teaching Slides/pixabay/`) and removes the other two.

**Never published:** the Mid-Term and End-Term question sets, the course plan, copyrighted reference textbooks, and the author's private notes. The download script only copies files it explicitly lists.

## Deploying

### Cloudflare Pages (primary)

- Build command: `npm run build`
- Output directory: `dist`
- Live address: https://bhm.premgaire.com.np, the default in `src/config/site.ts`, so `SITE_URL` is not needed (set it only to deploy elsewhere). Set `NODE_VERSION=22` or newer.

### GitHub Pages (fallback)

Set the URL and sub-path before building, for example:

```sh
SITE_URL=https://premgaire.github.io BASE_PATH=/BHM-Entrepreneurship/ npm run build
```

All internal links, images, the service worker and the manifest respect `BASE_PATH`. Publish `dist/` with the official `actions/upload-pages-artifact` and `actions/deploy-pages` actions.

### AdSense

The AdSense script (publisher `ca-pub-2456507055874040`) loads on every page, and `ads.txt` is generated from `site.ts`. Set `ADSENSE_ENABLED=false` to turn ads off, for example on preview builds.
