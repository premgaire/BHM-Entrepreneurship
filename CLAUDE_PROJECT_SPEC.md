# Project Specification: Pokhara University BHM Entrepreneurship Interactive Study Portal

## 1. Project Overview & Objective
Build a fast, mobile-first, hospitality-themed web portal and digital textbook for **Bachelor of Hotel Management (BHM) — Fundamentals of Entrepreneurship** following the **Pokhara University (PU)** syllabus.

- **Primary Content Source:** Read directly from the user's connected Google Drive folder (`BHM Ent... Book`), specifically prioritizing `Fundamentals_of_Entrepreneurship_BHM_Textbook_Draft2` (alongside `Fundamentals_of_Entrepreneurship_BHM_Textbook_Draft1`, `Book To Do List - Bimal Sir’s suggestion`, and `Notes on the Book` for completeness and refinements).
- **Core Structure:** Cover the Pokhara University syllabus systematically across **7 core chapters (plus 1 bonus/extra chapter = 8 chapters total)**. Every syllabus item (**subunit of a unit/chapter**) must be published as its **own dedicated, SEO-friendly webpage**, while remaining seamlessly connected to its parent chapter and the entire textbook hierarchy.
- **Thematic Identity ("Himalayan Boutique Hospitality"):** The UI/UX must feel like a refined, modern Nepali boutique hospitality and tourism publication—warm off-white/cream paper backgrounds (`#FAF8F5`), deep slate/charcoal typography (`#1E293B`), Himalayan pine green (`#1B4332`), and warm terracotta/copper accents (`#C25934`).

---

## 2. Tech Stack, Hosting & Deployment Architecture
Design the site as a **Static Site Generator (SSG)** project (recommended: **Astro** with TypeScript, Tailwind CSS, and React/Preact islands for interactive tools) so it builds into pure static HTML/CSS/JS with zero backend maintenance and instant page loads.

1. **Primary Hosting (Cloudflare Pages + GitHub):**
   - Configure the repository for seamless **GitHub** push workflows and automatic deployment on **Cloudflare Pages** (zero bandwidth limits, instant edge caching).
   - Support custom `.com.np` domain routing through Cloudflare DNS.
2. **Fallback Portability (GitHub Pages / Static Export):**
   - Keep all routing, asset paths, and PWA service workers relative/configurable via a single `SITE_CONFIG` file (`src/config/site.ts`) so the exact same build can deploy to **GitHub Pages** or **Cloudflare Pages** without code rewrites.
3. **Offline Progressive Web App (PWA):**
   - Include a valid `manifest.webmanifest` and Service Worker (`vite-plugin-pwa` or custom SW) so students in Nepal with unstable internet can install the textbook on Android/iOS/Desktop and read chapters, view cached cases, and run quizzes offline.

---

## 3. Information Architecture & Textbook Navigation
Every subunit page must visually anchor the student inside the full textbook:

- **URL Structure:** `/chapter-[number]/[subunit-slug]/` (e.g., `/chapter-1/concept-of-entrepreneurship/`).
- **Three-Column "Digital Textbook" Desktop Layout (Responsive Drawer on Mobile):**
  1. **Left Sidebar (Full Book Outline):** Collapsible tree showing all 8 Chapters and every Subunit inside each chapter. Displays live reading progress checkmarks (`localStorage`) and chapter completion percentage.
  2. **Center Reading Pane:**
     - Breadcrumb trail (`Home > Chapter X > Subunit Y`).
     - Clean, scannable academic formatting with hospitality callout boxes, summary tables, key definitions, and PU exam-focused highlights.
     - **Previous / Next Subunit Navigation Footer** at the bottom of every page so students can read sequentially from Chapter 1 to Chapter 8 without dead ends.
  3. **Right Sidebar (Sticky Action & Jump Panel):**
     - **"On This Page" Table of Contents** (auto-generated from `H2`/`H3` headings).
     - **Instant Resource Download Drawer** (always visible/sticky on desktop; floating bottom bar on mobile).

---

## 4. Bundled Resource Downloads (Every Page)
Host all downloadable study materials directly inside the repository under `/public/downloads/chapter-[X]/` (since total files are under 100 and Cloudflare Pages provides unlimited bandwidth).

- **Every subunit page** must include a clean, prominent **"Download Study Resources"** panel/button offering direct one-click downloads for that chapter/subunit:
  - **Chapter Notes (PDF)**
  - **Lecture Slides (PPTX / PDF)**
  - **Nepal Exotic Tourism Case Study Briefs (PDF)**
  - **Pokhara University Past Exam Questions & Solutions (PDF)**
- Organize `/public/downloads/` cleanly with placeholder/scaffolded files and a central manifest (`src/data/resources.ts`) so adding or replacing PDFs/slides automatically updates the download buttons across all relevant pages.

---

## 5. Woven "Exotic Tourism in Nepal" Case Architecture
Weave fictional and realistic hospitality entrepreneurship case studies mapped across Nepal's diverse geography throughout the entire textbook—both embedded inside relevant subunits and accessible via an interactive hub:

### Core Case Studies to Build & Embed
1. **Mustang / Manang High-Altitude Boutique Ski Resort** (Alpine snow tourism, seasonal hedging, high CAPEX, heli-skiing & wellness après-ski).
2. **Rara Lake & Kalinchowk Luxury Geodesic Glamping** (Eco-luxury canvas/dome camps, off-grid solar heating, premium experiential packaging).
3. **Langtang / Everest Region Thermal Igloo Village** (Seasonal snow-architecture hospitality, extreme cold-chain logistics, adventure niche).
4. **Ghandruk / Ilam Earth-Sheltered "Hobbit House" Eco-Lodges** (Biophilic underground/hillside architecture, low visual impact, agri-tourism integration).
5. **Chitwan / Bardia Canopy Treehouse & Jungle Wellness Retreat** (Community forestry partnerships, wildlife conservation hospitality).
6. *(Add 2–3 additional Nepali hospitality cases such as Bandipur Heritage Boutique Hotel or Pokhara Paragliding & Lakeside Micro-Brewery to align seamlessly with all 8 chapters.)*

### Visual Asset Strategy (Token-Efficient)
- **Do NOT waste tokens generating generic images.**
- Source verified, royalty-free, attribution-safe images from **Pixabay / Unsplash / Wikimedia Commons** for mountain landscapes, glamping tents, ski slopes, and boutique lodges, storing them locally in `/public/images/cases/` with proper metadata.
- Use custom **clean inline SVGs** generated by Claude Code ONLY for specialized diagrams, architectural cross-sections (e.g., Hobbit-house earth-sheltering or Igloo thermal layering), and the **Interactive Nepal Case Map**.

---

## 6. Interactive Pedagogical Tools (Full Suite)

### Tool 1: Interactive "Venture Lab" Map of Nepal (`/venture-map/`)
- Custom interactive SVG map of Nepal divided by ecological/tourism zones (Himalayan, Hilly, Terai) with clickable location pins for every exotic tourism case.
- Clicking a pin opens a **Case Dossier Card** displaying: Geographic Elevation & Climate, Target Guest Segment, Estimated Startup Capital (NPR), Key Regulatory Permits (ACAP, TIMS, National Park, Local Municipality), SWOT Summary, and direct links to the textbook subunits where that case is analyzed.

### Tool 2: 100+ Question Pool Chapter Quiz Engine (Every Chapter + `/quizzes/`)
- Create a structured JSON question bank (`src/data/quizzes/chapter-[1-8].json`) containing **at least 100 Pokhara University-style MCQs per chapter** (800+ questions total across the book, synthesized from the textbook chapters and PU exam patterns).
- **Randomization Engine:** On every quiz attempt, randomly sample **20 to 30 questions** (user-selectable: 20, 25, or 30 questions) from that chapter's 100+ pool, and shuffle both question order and answer choices (`A/B/C/D`).
- **Dual Mode Toggle:**
  - **Study Mode:** Instant feedback after each question with green/red highlight and a detailed explanation referencing the exact textbook subunit.
  - **Exam Simulation Mode:** Countdown timer, no mid-quiz answers, full scorecard and review breakdown at submission.

### Tool 3: Hospitality Feasibility & Unit Economics Simulator (`/tools/feasibility-calculator/`)
- Interactive financial modeling tool tailored to Nepali hospitality startups:
  - **Inputs:** Property Type Preset (*10-Pod Glamping*, *15-Room Ski Lodge*, *8-Unit Hobbit Eco-Lodge*, or *Custom*), Number of Units, Average Daily Rate (ADR in NPR), Peak Season Occupancy %, Off-Season Occupancy %, F&B Revenue (% of Room Rev), Initial CAPEX (NPR), Monthly Fixed Staff/Lease Costs (NPR), Variable Cost per Occupied Room.
  - **Live Outputs:** Annual Revenue, RevPAR, Gross Operating Profit (GOP), Break-Even Occupancy %, Estimated Payback Period (Years), and a visual 3-Year Cash Flow chart.

### Tool 4: BHM Business Model Canvas & Feasibility Worksheet Builder (`/tools/business-canvas/`)
- Interactive 9-block **Hospitality Business Model Canvas** (Value Proposition, Guest Segments, Channels, Guest Relationships, Revenue Streams, Key Resources, Key Activities, Key Partners, Cost Structure) with BHM-specific guiding prompts and pre-fillable Nepal tourism examples.
- Auto-saves student work in `localStorage` and includes a clean **"Print / Save as PDF Assignment"** stylesheet so students can submit their completed canvas for Pokhara University internal evaluation.

### Tool 5: "Pitch the Investor / Shark Tank Nepal" Decision Simulator (`/tools/pitch-simulator/`)
- Short, branching scenario challenges linked at the end of chapters (e.g., handling monsoon landslides at a hillside resort, negotiating collateral-free startup loans with Nepali banks, or managing seasonal staff retention in Mustang). Shows immediate financial and brand-reputation consequences of each choice.

### Tool 6: PU Exam Flashcards & Key Terms Deck (`/tools/flashcards/`)
- Flip-card revision deck organized by chapter covering Pokhara University short-answer definitions, entrepreneurship theories, legal registration steps in Nepal (OCR, PAN/VAT, Department of Tourism), and hospitality formulas.

---

## 7. Google AdSense Integration & Policy Compliance
Embed the user's verified Google AdSense publisher credentials cleanly from Day 1:

- **Publisher ID:** `ca-pub-2456507055874040`
- **Global `<head>` Script (Include on every page):**
  ```html
  <script async src="[https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2456507055874040](https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2456507055874040)" crossorigin="anonymous"></script>