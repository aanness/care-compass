# CareCompass — Preventive Care Finder

A React + Vite application that delivers personalized preventive health
recommendations (screenings, vaccines, and lifestyle counseling) based on
ODPHP MyHealthFinder guidelines.

---

## 🚀 Local Setup

### 1. Prerequisites
- [Node.js](https://nodejs.org/) v18 or later
- An [Anthropic API key](https://console.anthropic.com/)

### 2. Install dependencies
```bash
npm install
```

### 3. Configure your API key
```bash
cp .env.example .env
```
Open `.env` and replace the placeholder:
```
ANTHROPIC_API_KEY=sk-ant-your-real-key-here
```
> ⚠️ The key is used **server-side only** by the Vite dev proxy.
> It is never exposed in the browser bundle.

### 4. Start the dev server
```bash
npm run dev
```
Opens at **http://localhost:3000** automatically.

### 5. Build for production
```bash
npm run build      # outputs to /dist
npm run preview    # preview the production build locally
```

---

## 📁 Project Structure

```
carecompass/
├── index.html                       # Vite HTML entry point
├── vite.config.js                   # Vite config + Anthropic API proxy
├── package.json
├── .env.example                     # Copy to .env and add your key
├── .gitignore
│
├── public/
│   └── favicon.svg                  # Compass icon in Quadax navy + gold
│
└── src/
    ├── main.jsx                     # React DOM entry (StrictMode)
    ├── App.jsx                      # Root component — state, layout
    │
    ├── api/
    │   └── recommendations.js       # fetchRecommendations() — API call logic
    │
    ├── components/
    │   ├── Header.jsx               # App header with logo + tagline
    │   ├── PatientForm.jsx          # Age / sex / pregnancy input form
    │   ├── RecommendationList.jsx   # Results section wrapper
    │   ├── RecommendationCard.jsx   # Individual recommendation card
    │   ├── FilterBar.jsx            # Category filter pills
    │   ├── PatientSummary.jsx       # Profile chips above results
    │   ├── RiskBanner.jsx           # Age-based notice banner (45+, 50+, 65+)
    │   ├── LoadingSpinner.jsx       # Spinner + skeleton shimmer cards
    │   └── EmptyState.jsx           # No results UI
    │
    ├── constants/
    │   └── categories.js            # CATEGORIES config + verified TOPIC_URLS
    │
    ├── utils/
    │   └── healthUtils.js           # detectCategory() + resolveUrl()
    │
    └── styles/
        └── theme.js                 # Quadax brand tokens + globalCss + fonts
```

---

## 🔑 How the API proxy works

In local dev, the browser calls `/api/anthropic/v1/messages`.
Vite intercepts this and rewrites it to `https://api.anthropic.com/v1/messages`,
injecting your `ANTHROPIC_API_KEY` header server-side — **the key never touches the browser**.

```
Browser  →  POST /api/anthropic/v1/messages
Vite     →  POST https://api.anthropic.com/v1/messages  +  x-api-key: sk-ant-...
```

---

## ⚕️ API / CORS Note

The ODPHP MyHealthFinder API (`health.gov`) blocks direct browser requests (CORS).

**This prototype** uses the Anthropic API to generate equivalent ODPHP-guideline-based
recommendations without a backend. All topic links resolve to verified `odphp.health.gov` URLs.

**Production upgrade path:**
1. Add an Express or serverless proxy route: `POST /api/recommendations`
2. That route calls `https://health.gov/myhealthfinder/api/v3/topicsearch.json`
3. Returns live JSON to the browser — no CORS, no key exposure.

---

## ♿ Accessibility

- Semantic HTML: `<header>`, `<main>`, `<section>`, `<article>`, `<nav>`, `<aside>`
- `aria-live="polite"` on results + loading regions
- `aria-label`, `aria-required`, `aria-describedby` on all form fields
- `aria-pressed` on filter buttons, `aria-expanded` on card toggles
- `:focus-visible` keyboard ring on all interactive elements
- High-contrast Quadax brand palette (WCAG AA compliant)

---

## 🎨 Design

Colors match the **Quadax, Inc.** brand:
| Token       | Hex       | Usage                        |
|-------------|-----------|------------------------------|
| `navy`      | `#1A3A6B` | Header, text, chips          |
| `teal`      | `#2D7DD2` | Links, filter active, cards  |
| `tealLight` | `#4B9FE1` | Hover states                 |
| `gold`      | `#E8A200` | Logo, CTA button, accents    |
| `goldLight` | `#F5C842` | Button gradient end          |

Fonts: **DM Serif Display** (headings) + **DM Sans** (body) via Google Fonts.
