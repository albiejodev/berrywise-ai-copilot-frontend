# AI Workflow — Frontend

> AI-assisted engineering and product UX for the **Jetro AI** Next.js application (standalone frontend repository).

All financial intelligence runs in the **Jetro AI backend** repository (separate repo).

---

## 1. Frontend Role in the Product

The frontend is the **analyst experience layer** — it does not call Gemini directly. It presents AI outputs from the backend as actionable UI.

| Responsibility | Implementation |
| -------------- | -------------- |
| Report upload UX | `/dashboard/uploads` |
| Analysis visualization | Metrics, Recharts, insight lists |
| Comparison UI | `/dashboard/compare` |
| AI chat interface | `/dashboard/chat` |
| Export | `/dashboard/export` |
| Marketing | Landing page, hero, feature grid |

```text
Browser
  → Next.js App Router
  → React Query
  → services/api.ts
  → Backend API (Gemini runs server-side)
```

### Tech stack (this repo)

| Technology | Use |
| ---------- | --- |
| Next.js 16 | App Router, standalone Docker output |
| TypeScript | Shared types with API shapes |
| Tailwind CSS | Dark dashboard theme |
| Recharts | Revenue / profit trend charts |
| React Query | Caching, mutations, loading states |
| Framer Motion | Landing animations |

---

## 2. AI-Assisted Engineering (Frontend)

Built with **Cursor** for rapid UI iteration while keeping API boundaries clean.

| Tool | Frontend role |
| ---- | ------------- |
| **Cursor** | Pages, dashboard shell, sidebar layout, error UX, chart components, Docker |
| **Gemini API** | *Not used in browser* — all intelligence via backend |
| **Jetro AI** | UX flows for upload → analyze → compare → chat → export |

### Frontend build flow

```mermaid
flowchart LR
  A[User journeys] --> B[Cursor: pages + components]
  B --> C[api.ts + React Query]
  C --> D[Wire to backend endpoints]
  D --> E[Charts + ErrorAlert polish]
  E --> F[Responsive sidebar + Docker]
```

1. Map journeys to App Router segments under `app/dashboard/`.
2. Centralize HTTP in `services/api.ts`.
3. Use React Query for uploads, fetches, and chat mutations.
4. Render structured analysis with `AnalysisResults`, `TrendChart`, `MetricCard`.
5. Map API errors to friendly copy via `utils/errors.ts`.
6. Polish layout (fixed sidebar rail, mobile drawer).

> **Principle:** The UI reflects backend truth; no client-side model keys or duplicate AI logic.

---

## 3. Current AI Features (Implemented in UI)

These are **surfaced in the frontend** from backend analysis payloads:

### Financial report analysis

- Upload flow on `/dashboard/uploads`
- Results on `/dashboard` via `AnalysisResults.tsx`

### Risk extraction

- Risk score metric card
- `InsightList` for risk items (warning styling)

### Sentiment analysis

- Sentiment badge and confidence on dashboard header/cards

### AI-generated summaries

- Executive summary section
- Positive signals, risks, growth opportunities columns

### Earnings comparison

- Compare page: select two reports, display AI delta narrative

### AI analyst chat

- Chat page with message history and input bound to `/api/chat/message`

### Supporting frontend capabilities

| Capability | Location |
| ---------- | -------- |
| API client | `services/api.ts` |
| Friendly errors | `utils/errors.ts`, `ErrorAlert.tsx` |
| Type safety | `types/index.ts` |
| Demo assets | `public/sample-earnings-report.pdf` |

---

## 4. Planned Advanced AI Workflow (Future Scope)

> **Not implemented** — UX and client architecture ideas for richer AI experiences.

### Multi-agent financial reasoning

UI tabs or panels per agent output (extraction, risk, sentiment) with a merged “Analyst brief” view.

### Streaming AI insights

Progressive rendering: partial summary and skeleton charts fed by SSE/WebSocket from backend.

### Retrieval augmented generation (RAG)

Citation chips linking insight bullets to source report passages; hover previews.

### Vector search over uploaded reports

Global search bar in dashboard shell; semantic results list with jump-to-report.

### Memory-aware financial assistants

Sidebar context: “Previously analyzed: Acme Q3, Beta Q4” — chat pre-loaded with portfolio memory.

### Agent-based report comparison workflows

Structured diff UI: metric deltas, guidance changes, risk language shifts with page refs.

### AI-generated investment memo pipelines

“Generate memo” wizard → preview → edit → export PDF/Markdown from frontend.

---

## 5. Engineering Philosophy (Frontend)

### AI accelerates UI — product judgment stays human

- Cursor drafts components; engineer owns information hierarchy and accessibility.
- No API keys in client env (only `NEXT_PUBLIC_API_URL`).

### Scalable architecture

- **Single API module** — all backend calls in `services/api.ts`
- **App Router** — colocated pages, shared dashboard layout
- **Component boundaries** — `ui/`, `layout/`, `dashboard/`, `landing/`

### Premium UX

- Dark, startup-grade visual language
- Responsive dashboard (mobile drawer, `lg:ml-64` content offset)
- Loading and empty states on every data-dependent view
- User-facing errors, never raw provider JSON

### Product-oriented engineering

- Landing → dashboard funnel with clear CTAs
- Demo PDF/TXT in `public/` for instant value
- Export as Markdown for analyst workflows

---

## 6. Conclusion

The Jetro AI frontend demonstrates:

| Dimension | Evidence |
| --------- | -------- |
| **Product engineering** | Full dashboard, landing, compare, chat, export |
| **Clean AI boundary** | No client Gemini; typed API integration |
| **AI-native workflow** | Cursor-accelerated UI with maintainable structure |
| **Room to grow** | Streaming, RAG citations, search — without rewriting core |

---

*Frontend · Jetro AI Financial Research Copilot · See [README.md](./README.md)*
