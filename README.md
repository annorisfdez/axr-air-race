<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./images/axr-logo.svg" />
    <img src="./images/axr-logo-dark.svg" alt="AXR Air Race Series Logo" width="160" />
  </picture>

  <h1>AXR — Urban Air Race Series Showcase</h1>

  <p>
    <strong>A bilingual (English &amp; Spanish) aviation motorsport platform spotlighting the Porto 2026 Douro River track, elite pilots roster, host cities, race news, and broadcast-grade typography.</strong>
  </p>

  <p>
    <a href="https://annorisfdez.github.io/axr-air-race/">
      <img src="https://img.shields.io/badge/Live%20Demo-annorisfdez.github.io%2Faxr--air--race-E11D48?style=for-the-badge&labelColor=09090B" alt="Live Demo" />
    </a>
    &nbsp;
    <a href="https://github.com/annorisfdez/axr-air-race">
      <img src="https://img.shields.io/badge/GitHub-annorisfdez%2Faxr--air--race-F4F4F5?style=for-the-badge&labelColor=09090B" alt="GitHub Repository" />
    </a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/i18n-English%20%26%20Spanish-E11D48?style=for-the-badge&labelColor=09090B" alt="Bilingual EN ES" />
    <img src="https://img.shields.io/badge/HTML5-Multi--Page-09090B?style=for-the-badge&logo=html5&logoColor=E34F26" alt="HTML5" />
    <img src="https://img.shields.io/badge/CSS3-Broadcast%20UI-09090B?style=for-the-badge&logo=css3&logoColor=1572B6" alt="CSS3" />
    <img src="https://img.shields.io/badge/Node.js-Static%20Server-09090B?style=for-the-badge&logo=nodedotjs&logoColor=68A063" alt="Node.js" />
  </p>
</div>

---

<div align="center">
  <a href="https://annorisfdez.github.io/axr-air-race/">
    <img src="./axr-air-race-demo.gif" alt="AXR Air Race Series animated walkthrough preview" width="100%" />
  </a>
  <br />
  <sub><em>Live preview recorded from the bilingual broadcast showcase — <a href="https://annorisfdez.github.io/axr-air-race/">open the interactive demo</a>.</em></sub>
</div>

---

## What It Does

**AXR — Air Race Series** is a bilingual (`EN` / `ES`) static web experience for an urban competitive air-racing championship centered on **Porto 2026** over the Douro River. It brings together dedicated pages for the sport format, elite pilot lineup, host cities, pylon track maps, media library, partners, interactive play section, and nine editorial race articles in both English and Spanish.

---

## What Problem It Solves

Live motorsport and aviation series juggle pilots, venues, regulations, press updates, and multi-language audiences—often burying key event info inside sluggish CMS templates. **AXR** solves this with a sharp, broadcast-ready static architecture where every race guide, pilot profile, and bilingual news story renders rapidly with unmistakable visual identity.

---

## Who It's For

- **Motorsport and aviation event organizers** designing a high-energy, sponsor-ready digital hub for fans and media.
- **Sports journalists and fans** exploring pilot profiles, race rules, and the **Porto / Douro River** pylon circuit.
- **Frontend developers** studying bilingual static site structure (`en/` & `es/`), custom `<dialog>` modals, and asset-verification scripting (`verify-assets.mjs`).

---

## Key Features

- **Full Bilingual Routing (`EN` &amp; `ES`):** Mirrored multi-page routes across both languages covering `sport/`, `pilots/`, `host-cities/`, `porto/`, `media/`, `partners/`, `play/`, `about/`, `contact/`, and legal pages.
- **Editorial Race Newsroom:** Nine full-length race stories localized in English and Spanish (including *A Lap of the Douro Race Track*, *The Pilots Shaping ARC*, and *What Decides an Air Race*).
- **Interactive Contact Modal (`custom.js`):** Accessible native HTML `<dialog>` flow with automatic language detection based on route path and `document.documentElement.lang`.
- **Broadcast Aviation Artwork:** High-resolution WebP aircraft silhouettes, Douro pylon circuit maps, spectator vistas, and responsive dark/light SVG logos (`axr-logo.svg` / `axr-logo-dark.svg`).
- **Built-In QA Scripts:** Includes `npm run check` (`check.mjs`) and `npm run verify-assets` (`verify-assets.mjs`) alongside a zero-dependency Node.js server (`server.mjs`, port `5186`).

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Site Structure** | Bilingual static HTML5 (`en/`, `es/`, root pages) |
| **Styling & Identity** | Custom CSS3, broadcast-grade typography, adaptive SVG logos |
| **Interactivity** | Vite-bundled `build/assets/home-*.js`, `custom.js` native `<dialog>` |
| **Media Assets** | Optimized WebP aircraft, pilot, pylon map &amp; venue photography |
| **Server & Verification** | Node.js ESM (`server.mjs`, port `5186`, `check.mjs`, `verify-assets.mjs`) |
| **Hosting** | GitHub Pages (`main` branch static deployment) |

---

## Live Demo

Explore the live interactive experience here: **[https://annorisfdez.github.io/axr-air-race/](https://annorisfdez.github.io/axr-air-race/)**

**What to try:**
1. Scroll the **landing showcase** to inspect the Douro River aerial hero, race typography, and aircraft graphic overlays.
2. Switch between **English (`/en/`) and Spanish (`/es/`)** routes to see localized navigation, articles, and the language-aware **contact dialog**.
3. Explore **Porto**, **Pilots**, and **News** (such as *A Lap of the Douro Race Track*) to browse circuit maps and pilot bios.

---

## How to Install & Run Locally

Clone the repository and start the included Node.js static server (`server.mjs`):

```bash
git clone https://github.com/annorisfdez/axr-air-race.git
cd axr-air-race
node server.mjs
```

Additional npm scripts from `package.json`:

```bash
npm start
npm run check
npm run verify-assets
```

Open **`http://127.0.0.1:5186`** in your browser. Override the port anytime with `PORT=8080 node server.mjs`.

---

## Key Screenshots

### Live Website Walkthrough

| Desktop Hero (`1440×900`) | Series &amp; Aviation Experience |
| :---: | :---: |
| <img src="./assets/showcase/01-hero.png" alt="AXR Air Race Series Hero" width="420" /> | <img src="./assets/showcase/02-mid-top.png" alt="AXR Air Race Series Core Experience" width="420" /> |

| Race Circuit &amp; Media Grid | Footer &amp; Finale |
| :---: | :---: |
| <img src="./assets/showcase/03-mid-bottom.png" alt="AXR Air Race Series Interactive Showcase" width="420" /> | <img src="./assets/showcase/04-footer.png" alt="AXR Air Race Series Footer" width="420" /> |

<div align="center">
  <p><strong>Mobile Responsive View (<code>390×844</code>)</strong></p>
  <img src="./assets/showcase/05-mobile.png" alt="AXR Air Race Series Mobile View" width="260" />
</div>

### Featured Aerial &amp; Track Artwork (WebP)

| Douro Hero (`hero-douro-clean`) | Porto Pylon Map (`porto-map-pylons`) | Aircraft Lineup (`lineup`) |
| :---: | :---: | :---: |
| <img src="./build/assets/hero-douro-clean-Dxu-1h_F.webp" alt="AXR Douro River Aerial Hero" width="270" /> | <img src="./build/assets/porto-map-pylons-B1T8Pfnt.webp" alt="AXR Porto Pylon Track Map" width="270" /> | <img src="./build/assets/lineup-CvXgkN0e.webp" alt="AXR Aircraft Lineup" width="270" /> |

---

## What I Learned Building It

- **Bilingual static architecture:** Mirroring routes cleanly between English and Spanish without a runtime translation flash or broken internal links.
- **Automated asset verification:** Writing `verify-assets.mjs` to catch missing images or paths across more than 1,200 static media blobs before shipping.
- **Broadcast-grade visual rhythm:** Balancing crisp sans-serif headlines, crimson (`#E11D48`) telemetry accents, and aerial photography so speed reads immediately.
- **Native `<dialog>` UX:** Using standard HTML `<dialog>` in `custom.js` for keyboard-accessible, dependency-free contact modals.

---

## Project Status & Future Improvements

**Current status:** Live, bilingual, and deployed on GitHub Pages with local Node.js server and built-in asset verification scripts.

**Planned improvements:**
- Add an **interactive SVG Douro pylon-gate simulator** showing speed zones and turn G-forces on hover.
- Introduce **race-weekend schedule countdown timers** synchronized to Porto local time (`WEST`).
- Add **pilot comparison cards** for side-by-side aircraft specs and qualifying times.
- Consolidate **media downloads** into filterable press-kit packs by city and season.
