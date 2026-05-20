# Jetro AI — Frontend

Next.js dashboard and marketing site for the **Jetro AI Financial Research Copilot**. Consumes the Express API for uploads, analysis visualization, comparison, chat, and export.

> **Standalone repository** — requires the Jetro AI backend API. Set `NEXT_PUBLIC_API_URL` to your backend base URL.

---

## Features

| Feature | Route | Description |
| ------- | ----- | ----------- |
| Landing page | `/` | Hero, features, demo preview |
| Dashboard | `/dashboard` | Metrics, charts, analysis results |
| Uploads | `/dashboard/uploads` | PDF/TXT upload → API analysis |
| AI Chat | `/dashboard/chat` | Analyst Q&A on uploaded reports |
| Compare | `/dashboard/compare` | Side-by-side quarter comparison |
| Export | `/dashboard/export` | Download analysis as Markdown |

---

## Tech Stack

| Category | Technologies |
| -------- | ------------ |
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| Charts | Recharts |
| Data fetching | TanStack React Query |
| Motion | Framer Motion |
| Icons | Lucide React |

The frontend **does not call Gemini directly** — all AI runs through the backend API.

---

## Quick Start

### Prerequisites

- Node.js 18+
- Jetro AI backend API running at `http://localhost:4000` (clone and start the backend repo)

### Install & run

```bash
npm install
cp .env.local.example .env.local
npm run dev
```

App: **http://localhost:3000**

Ensure `.env.local` contains:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

### Production

```bash
npm run build
npm start
```

---

## Environment Variables

| Variable | Description |
| -------- | ----------- |
| `NEXT_PUBLIC_API_URL` | Backend base URL (required at build time for Docker) |

---

## Project Structure

```txt
src/
├── app/
│   ├── page.tsx                 # Landing
│   ├── layout.tsx               # Root layout
│   ├── globals.css
│   └── dashboard/
│       ├── layout.tsx           # DashboardShell + sidebar
│       ├── page.tsx             # Main dashboard
│       ├── uploads/page.tsx
│       ├── chat/page.tsx
│       ├── compare/page.tsx
│       └── export/page.tsx
├── components/
│   ├── ui/                      # Button, Card, Badge, Input, ErrorAlert
│   ├── layout/                  # Sidebar, DashboardShell
│   ├── landing/                 # Hero, Navbar, FeatureGrid, DemoPreview
│   └── dashboard/               # MetricCard, TrendChart, AnalysisResults
├── services/
│   └── api.ts                   # REST client (all backend calls)
├── providers/
│   └── QueryProvider.tsx        # React Query
├── types/
│   └── index.ts                 # Shared interfaces
├── utils/
│   └── errors.ts                # User-friendly error mapping
└── lib/
    └── utils.ts                 # Tailwind cn() helper
```

### Data flow

```txt
Page / Component
  → React Query (cache, loading)
  → services/api.ts
  → Backend REST API
  → UI (charts, cards, chat)
```

---

## Key UI Patterns

- **Dark theme** — Product-grade `#050505` dashboard
- **Responsive sidebar** — Mobile drawer + fixed desktop rail (`lg:ml-64`)
- **Error handling** — `ErrorAlert` + `utils/errors.ts` (no raw API errors in UI)
- **Charts** — Revenue/profit trends via Recharts in `TrendChart.tsx`

---

## Docker

```bash
docker build -t jetro-frontend --build-arg NEXT_PUBLIC_API_URL=http://localhost:4000 .
docker run -p 3000:3000 jetro-frontend
```

Requires `output: "standalone"` in `next.config.ts` (already configured).

Point `NEXT_PUBLIC_API_URL` at your running API (local or deployed).

---

## Scripts

| Command | Description |
| ------- | ----------- |
| `npm run dev` | Next.js dev server (port 3000) |
| `npm run build` | Production build |
| `npm start` | Run production server |
| `npm run lint` | ESLint |

---

## Demo Assets

| File | Use |
| ---- | --- |
| `public/sample-earnings-report.pdf` | Sample PDF for uploads |
| `public/sample-report.txt` | Sample text report |

Upload with company name **Acme Corp** to see demo analysis on the dashboard.

---

## Related Docs

| Document | Description |
| -------- | ----------- |
| [AI_WORKFLOW.md](./AI_WORKFLOW.md) | AI-assisted engineering, UX, future scope |
