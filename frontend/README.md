# DevMind — Enterprise AI Coding & Developer Knowledge Assistant (Frontend)

Production-quality React + TypeScript + Material UI frontend for the Enterprise
AI Coding & Developer Knowledge Assistant. This is a **frontend-only redesign**:
no backend logic, business rules, or API contracts were changed. Every request
in the app maps to one of the confirmed FastAPI endpoints below.

## Confirmed API surface (unchanged)

```
GET    /health
GET    /db-test
POST   /auth/login          (application/x-www-form-urlencoded — OAuth2 form)
GET    /auth/me
GET    /developers
POST   /developers
GET    /developers/{developer_id}
PUT    /developers/{developer_id}
DELETE /developers/{developer_id}
GET    /projects
POST   /projects
GET    /projects/{project_id}
PUT    /projects/{project_id}
DELETE /projects/{project_id}
POST   /documents/upload    (multipart/form-data)
GET    /documents
GET    /documents/{document_id}
DELETE /documents/{document_id}
POST   /chat
GET    /
```

No endpoints beyond this list are called anywhere in the codebase.

## Getting started

```bash
npm install
cp .env.example .env      # set VITE_API_BASE_URL to your FastAPI backend
npm run dev                # starts on http://localhost:5173
```

Build for production:

```bash
npm run build              # outputs to dist/
npm run preview            # preview the production build locally
```

## Design system

| Token          | Value       |
|----------------|-------------|
| Background     | `#0F1117`   |
| Card surface   | `#171B24`   |
| Sidebar        | `#151923`   |
| Primary accent | `#7C5CFF`   |
| Border radius  | `16px`      |
| Font           | Inter (UI), JetBrains Mono (code) |
| Spacing grid   | 8px base unit |

All tokens live in `src/theme.ts` (`tokens` export + MUI theme). A light-mode
theme is also included and toggled from the navbar / Settings page for
accessibility, while dark stays the primary, default experience.

## Structure

```
src/
  api/            Axios calls, one file per resource — mirrors the endpoint list above
  components/
    layout/       Sidebar, Navbar, AppLayout (fixed sidebar, sticky navbar)
    common/       KpiCard, EmptyState, ErrorState, ConfirmDialog, StatusChip
    chat/         ChatHistoryPanel, ChatMessage (markdown + code highlighting), CitationCard
    projects/     ProjectDialog (add/edit)
    developers/   DeveloperDialog (add/edit)
    documents/    UploadDialog, DocumentDetailsDialog
  context/        AuthContext (JWT session, persisted in localStorage)
  hooks/          useAuth
  pages/          Dashboard, AI Chat, Projects, Developers, Documents, Settings, Login, 404
  routes/         ProtectedRoute (auth-gated layout route)
  theme.ts        Design tokens + MUI theme
```

## Notes on data shapes

Because the live OpenAPI schema definitions for request/response bodies
weren't inspectable from the provided Swagger export (models were present but
collapsed with no field-level detail), all TypeScript interfaces in
`src/types/index.ts` use permissive optional fields and multiple common key
aliases (e.g. `file_name` / `filename` / `name`). This means the UI renders
gracefully against your actual backend field names without guessing at (or
inventing) a stricter contract. If you want the types tightened to your exact
Pydantic schemas, share the live `/openapi.json` and the interfaces can be
locked down precisely.

## What changed vs. what didn't

- ✅ Changed: layout, spacing, visual hierarchy, componentization, empty/error/loading states, responsiveness.
- ✅ Changed: dark enterprise theme, sidebar/navbar structure, chat layout density.
- 🚫 Not changed: API endpoints, request/response payloads, auth flow (JWT + OAuth2 form login), routing targets, business logic.
