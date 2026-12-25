# Ruved Aalam — Engineering Portfolio

Personal engineering portfolio for **Ruved Aalam** (Senior Software Engineer IC3 @ Oracle, ex-Barclays, ex-MAQ Software), built with **React 19**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Vite**.

## Highlights
- **Interactive System Simulators**:
  - **AegisFlow (`SYS-01`)**: 9-node LangGraph & hybrid RAG pipeline walkthrough (`ChromaDB` + `SQLite FTS5 BM25` RRF), zero-trust boundary trace, verified source artifact links, and `E3–E10` ablation benchmarks (`github.com/ruved/AegisFlow`).
  - **Barclays Streaming (`SYS-02`)**: `5M+` daily Kafka events, consumer backpressure, transactional outbox, automated DLQ replay, and engineering tradeoffs.
  - **Oracle IC3 (`SYS-03`)**: Runtime latency profiler (`580 → 405 ms` REST p95, `14 → 8.4 s` batch SQL) and schema-validated RBAC tool gate.
- **Interactive 3D Flash Cards**: Concise resting summaries for experience and technical stack with click-to-flip depth.
- **Recruiter Utilities**: `⌘K` / `Ctrl+K` quick jump palette, ATS-printable resume modal (`@media print`), Dark/Light theme toggle, and Netlify Forms support (`netlify.toml`).

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Netlify Deploy

```bash
npm run build
```

Configured via `netlify.toml` (`command = "npm run build"`, `publish = "dist"`).
