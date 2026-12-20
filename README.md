# SemCheck

**GGSIPU Semester Results, SGPA/CGPA Analytics, Cohort Leaderboard & Study Resources**

SemCheck is a fast, modern web app and installable PWA built for Guru Gobind Singh Indraprastha University (GGSIPU) students. Fetch your live result from `examweb.ggsipu.ac.in`, inspect interactive performance analytics, compare with peers on a shared leaderboard, print clean provisional marksheets, and browse syllabi, notes, lab manuals, and PYQs — all in one place.

---

## Features

- **Live GGSIPU Portal Lookup**
  - Direct session proxy to `examweb.ggsipu.ac.in` with `;jsessionid=` URL handling and safe cookie rotation.
  - **Client-side SHA-256 hashing**: your portal password is salted with the captcha and hashed locally in the browser before the request leaves your device.
  - Smart login error classification — clearly separates wrong captcha, expired session, HTTP rejections, and wrong password attempts (with a 3-attempt lockout warning so you don’t accidentally lock your account).
- **Analytics Dashboard & Visualizations**
  - Interactive **Nivo** charts (line, stacked bar, and donut charts) for semester-wise SGPA/CGPA trends, internal vs. external splits, and credit distributions.
  - Subject-level breakdowns, CGPA/percentage calculations aligned with GGSIPU rules, and head-to-head student comparison.
- **Shared Cohort Leaderboard**
  - Live syncing via **Firebase Firestore** with institute, programme, batch, and metric filters (CGPA / latest SGPA).
  - Real-time active visitor counter powered by ephemeral anonymous heartbeats.
  - Slide-over profile drawer and side-by-side compare modal.
  - **17 Predefined Transparent PNG Avatars** (9 boys, 8 girls) with automatic Indian name-based matching and a built-in picker (`All` / `Girls` / `Boys`) — no photo uploads required.
- **Study Resources Directory**
  - **75 GGSIPU programmes** across 7 streams (`Engineering`, `Computing`, `Management`, `Law`, `Arts & Media`, `Medical & Sciences`, `Design & Education`).
  - Instant search across programmes, paper codes, and subjects.
  - Split-pane reader with semester filters and tabs for **Theory**, **Lab**, **Notes**, **PYQs**, and **Practicals**.
- **Export & Share**
  - Printable A4 provisional marksheet (Save as PDF via browser print dialog).
  - Downloadable branded result share card.
- **Modern UX & PWA**
  - Installable Progressive Web App with offline caching via `vite-plugin-pwa`.
  - Smooth scrolling with Lenis, spring transitions with Motion, Command Palette, multiple light/dark themes, and a structured **Terms of Service & Privacy Policy** modal.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, Vite 8, Tailwind CSS v4, Motion (`motion/react`), Lenis, Lucide React |
| **Charts** | Nivo (`@nivo/core`, `@nivo/line`, `@nivo/bar`, `@nivo/pie`) |
| **Fonts** | Plus Jakarta Sans, JetBrains Mono, Pixelify Sans (`.font-dot`) |
| **Backend** | Node.js, Express (`server/`), Vercel serverless entry (`api/index.js`) |
| **Database** | Firebase Firestore (`leaderboard_entries`, `active_presence`) |
| **PWA** | `vite-plugin-pwa` (Workbox precaching & runtime font caching) |
| **Tooling** | TypeScript (`tsc --noEmit`), ESLint + `@firebase/eslint-plugin-security-rules` |

---

## Project Structure

```text
├── api/
│   └── index.js                 # Serverless API wrapper (Vercel)
├── client/
│   ├── index.html               # HTML entry, meta tags & Google Fonts
│   ├── public/
│   │   ├── assets/avatars/      # 17 unified 512x512 transparent PNG avatars
│   │   ├── icon.svg             # SemCheck (SC) vector app icon
│   │   └── *.png / favicon.ico  # PWA & favicon icon set
│   └── src/
│       ├── App.jsx              # Root shell, routing tabs, theme & Firestore sync
│       ├── index.css            # Tailwind v4 theme tokens & utilities
│       ├── components/
│       │   ├── charts/          # Nivo chart wrappers
│       │   ├── layout/          # TopNav & Footer
│       │   ├── ui/              # LegalModal, ProfileAvatar, CommandPalette, Print & Share modals
│       │   └── views/           # Login, Analytics, Compare, Leaderboard & Study Resources
│       ├── data/                # Programme & syllabus study resources dataset
│       ├── hooks/               # Online status & PWA install hooks
│       └── lib/                 # Avatar helpers, Firebase setup & themes
├── server/
│   ├── index.js                 # Express server entrypoint
│   ├── app.js                   # /api/health, /api/ipu/* & /api/leaderboard routes
│   └── ggsipuClient.js          # GGSIPU session handling, error parser & result extractor
├── shared/
│   ├── ggsipuCredits.js         # Credit & subject type classification
│   ├── ipuColleges.js           # Institute code & short-name resolver
│   ├── ipuEngine.js             # SGPA/CGPA/percentage & ranking engine
│   └── ipuProgrammes.js         # Programme code resolver
├── firebase-blueprint.json      # Firestore schema blueprint
├── firestore.rules              # Hardened Firestore security rules
├── vite.config.js               # Vite + Tailwind + PWA configuration
└── vercel.json                  # Deployment routing config
```

---

## Getting Started

### Prerequisites
- **Node.js** 18+
- **npm** (or Bun)
- A configured Firebase project with Firestore enabled (if deploying your own instance)

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Start the development server (Express API + Vite frontend)
npm run dev
```

By default, the app runs on `http://localhost:3000`.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the development server (`node server/index.js`) |
| `npm run build` | Builds the production frontend bundle into `dist/` |
| `npm run start` | Runs the Express server serving the production build |
| `npm run lint` | Runs TypeScript checks (`tsc --noEmit`) |
| `npx eslint firestore.rules` | Validates Firestore security rules |
| `npm run clean` | Removes the `dist/` build directory |

---

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Health check and upstream portal status |
| `GET` | `/api/ipu/captcha` | Initializes a GGSIPU portal session and returns the captcha image |
| `POST` | `/api/ipu/fetch-result` | Authenticates with hashed credentials, fetches all declared semesters, and returns structured academic data |
| `GET` | `/api/leaderboard` | Returns in-memory live leaderboard snapshot |

---

## Privacy & Security

- **No plaintext passwords stored**: passwords are SHA-256 hashed with the captcha code in the browser before transmission and are never saved or logged.
- **No PII on leaderboard**: only academic details (name, enrollment number, institute, programme, batch, marks, credits, SGPA, CGPA, and predefined avatar ID) are synced to Firestore.
- **Hardened Firestore rules**: `firestore.rules` enforces strict field allowlists, type/size bounds, and server timestamps (`request.time`), with zero delete access from clients.
- **Ephemeral sessions**: temporary `JSESSIONID` cookies are cleared immediately after each fetch (10-minute max lifetime).
- **No ad tracking or photo uploads**: avatars are strictly predefined transparent PNG portraits.

---

## Disclaimer

**SemCheck** is an independent student utility built for GGSIPU students and is **not** officially affiliated with, operated by, or endorsed by Guru Gobind Singh Indraprastha University. All printable marksheets and analytics are provisional copies for personal academic reference only — always verify official transcripts with your college examination cell.

---

## License

Licensed under the **Apache License 2.0**.
#   Y Y Y  
 #   Y Y Y  
 #   Y Y Y  
 