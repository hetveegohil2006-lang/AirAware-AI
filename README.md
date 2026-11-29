# AirAware AI — Atmospheric Intelligence

AirAware AI is a global atmospheric intelligence and personal air-quality planning web application. It pairs a modular HTML5 / Compiled Tailwind CSS v4 / Vanilla ES6+ frontend with an Express 5 + SQLite (`node:sqlite`) + Gemini AI backend.

## Key Features

- **Live Global Air Quality & Weather**: Integrates with Open-Meteo Air Quality & Forecast APIs (with 15-minute server caching and transparent fallback labeling when offline).
- **Global Interactive AirMap**: Built with Leaflet.js and OpenStreetMap tiles (no Google Maps API key required), featuring searchable global countries/cities and a throttled server-side OSM Nominatim geocoding proxy (`/api/geocode`).
- **Gemini AI Atmospheric Advisor**: Context-aware copilot powered by `@google/genai` on the backend, tailored with your active city telemetry, AQI/PM2.5 conditions, and saved respiratory preferences.
- **Full-Stack Persistence (`node:sqlite`)**: HTTP-only JWT cookie authentication (`bcryptjs` password hashing), Daily Planner schedules & auto-rescheduling, Community Challenges & Pacts, Carbon/Impact CSV export, and Indoor Sanctuary room controls.
- **Responsive Light & Dark Themes**: Compiled Tailwind CSS v4 `@theme inline` tokens synced to CSS custom properties with accessible focus states, toast notifications, and XSS sanitization (`DOMPurify` + `escapeHtml`).

> **Note on Sensor Data**: Outdoor atmospheric telemetry comes from Open-Meteo when reachable and falls back to labeled regional demo baselines if offline. Indoor Sanctuary room PM2.5/TVOC/CADR telemetry is simulated for demonstration purposes.

## Tech Stack

- **Frontend**: HTML5, CSS3, Tailwind CSS v4 (`@tailwindcss/vite`), Vanilla JavaScript (ES6+), Vite, Chart.js, Leaflet.js, DOMPurify
- **Backend**: Node.js (`>=22.13.0`), Express 5, `node:sqlite`, `@google/genai`, `bcryptjs`, `jsonwebtoken`, `cookie-parser`, `helmet`, `express-rate-limit`, `zod`
- **Testing**: Node 24 Native Test Runner (`node --test`), Supertest (46 automated tests across 11 test suites, zero test framework overhead)

## Quality, Accessibility & Security Architecture

- **Code Quality**: Clean modular architecture; decoupled static location datasets (`src/data/locationData.js`); centralized EPA AQI breakpoints & pollutant profiles (`src/utils/aqiUtils.js`); modular view functions (`renderZoneCard`, `renderFleetRow`); strict separation of concerns between UI components and backend persistence.
- **Accessibility (WCAG 2.1 AA)**: Keyboard-navigable with unmistakable `:focus-visible` styling; native skip-to-content anchor; dynamic updates announced via `aria-live`; full support for `prefers-reduced-motion: reduce`.
- **Security Engineering**: HTTP-only, SameSite=Lax JWT authentication cookies; Bcrypt (10 salt rounds); Helmet CSP headers restricting external scripts; Zod strict schema validation on all inputs; parameterized SQLite queries preventing SQL injection; multi-tier rate limiting on auth, AI, and general traffic.
- **Environmental Problem Alignment**: Standardized EPA US AQI breakpoints (0-500) integrated with WHO 24-hour PM2.5 guidelines (15 µg/m³); clear distinction between live Open-Meteo satellite/ground telemetry and simulated room microclimates.

## Project Structure

```text
airaware-ai/
├── index.html
├── vite.config.js
├── package.json
├── .env.example
├── public/assets/           # Static SVG/image assets
├── src/
│   ├── components/          # Header, Sidebar, Theme & Shared UI controls
│   ├── pages/               # Dashboard, AirMap, AI Advisor, Planner, Sanctuary, Community, Impact, Profile, Auth
│   ├── services/            # Frontend API clients & state stores
│   ├── styles/              # Compiled Tailwind v4 entry & theme tokens
│   └── utils/               # Safe markdown/HTML sanitization, modal, toast helpers
├── server/
│   ├── db/                  # SQLite schema initialization & default user seeding
│   ├── middleware/          # JWT auth guard, Helmet, CORS, rate limiters
│   ├── routes/              # Auth, Air Quality, User Data, and AI endpoints
│   ├── services/            # Open-Meteo/Nominatim proxy & Gemini AI integration
│   └── server.js            # Express app factory & production static server
└── tests/                   # Automated API & utility tests
```

## Setup & Installation

1. **Verify Node.js version** (`>=22.13.0` required for built-in `node:sqlite`):
   ```bash
   node -v
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment variables**:
   Copy `.env.example` to `.env` and fill in your values:
   ```env
   PORT=3001
   NODE_ENV=development
   GEMINI_API_KEY=your_google_ai_studio_api_key_here
   GEMINI_MODEL=gemini-2.5-flash
   JWT_SECRET=replace_with_a_long_random_secret_string
   ALLOWED_ORIGIN=http://localhost:5173
   ```
   > **Security Reminder**: Never commit `.env` to Git. If a `GEMINI_API_KEY` was used only locally during early testing, rotate it in Google AI Studio and generate a strong random `JWT_SECRET` before deploying to production.

## Available Scripts

### 🚀 Production-Ready Unified App (Single Command)
Run the fully unified production web app where the backend and frontend run together on a single port:
```bash
npm run build
npm start
```
Then open your browser at **`http://localhost:3001`**. Both backend API routes and the compiled responsive frontend are served seamlessly from this port without CORS or proxy boundaries.

### 💻 Development Mode (Hot-Reloading)
Run both the Express backend and the Vite hot-reloading dev server concurrently:
```bash
npm run dev
```
- **Backend API**: `http://localhost:3001`
- **Frontend (Vite)**: `http://localhost:5173` (requests to `/api` automatically proxy to `http://127.0.0.1:3001`)

### Additional Commands
- `npm test` — Runs the automated test suite (`tests/*.test.js`) testing all auth, planner, impact, sanctuary, AI, and security endpoints.
- `npm run server` — Runs the Express backend standalone.
- `npm run client` — Runs the Vite development server standalone.

## Demo Account

On first boot, the SQLite database automatically seeds a ready-to-use demo account:

- **Email**: `aris.vance@deeporbital.org`
- **Password**: `Password123`

You can also create your own account via **Create Account (`/signup`)** with your preferred country and city.
