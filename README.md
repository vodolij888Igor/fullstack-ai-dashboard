# OpsPilot AI

**Repository:** `fullstack-ai-dashboard`

**OpsPilot AI** is a **full-stack portfolio demo**: a **Next.js** (React, TypeScript, Tailwind CSS) **SaaS-style operations dashboard** paired with a **FastAPI** backend. Together they show how teams can **analyze business tasks**, **route workflows**, and turn unstructured operational requests into **structured actions** (`summary`, `priority`, `recommended_action`, `suggested_tool`).

This is **not** a production SaaS — it is a polished UI shell plus a real HTTP API you can run locally for recruiters and clients.

**Positioning:** Full-stack AI operations dashboard — classify urgency, route work, and operationalize requests.

**Professional angle:** AI Automation Engineer · AI Integration Developer · Full-Stack AI Product Developer · AI Creator

---

## Screenshots

### Dashboard Overview

![Dashboard Overview](docs/images/dashboard-overview.png)

### Workflow Modules

![Workflow Modules](docs/images/workflow-modules.png)

### Task Analysis

![Task Analysis](docs/images/task-analysis.png)

### Analysis Response

![Analysis Response](docs/images/analysis-response.png)

### Recent Activity

![Recent Activity](docs/images/recent-activity.png)

---

## What this project is

| Piece | Role |
| ----- | ---- |
| **Frontend** | Next.js App Router dashboard — navigation shell, KPIs, workflow modules, **task analysis** UX, backend response panel |
| **Backend** | FastAPI + Pydantic — JSON API with **placeholder analysis logic** |
| **Integration** | Browser → `POST http://127.0.0.1:8000/analyze-task` — stable contract for future AI or automation backends |

**Explicitly out of scope:** authentication, database persistence, billing backends, OpenAI (or any external AI API), deployment automation — kept minimal so the repo stays easy to clone and run.

---

## Business story

Operations teams receive messy inbound work (email, chat, CRM notes). **OpsPilot-style flow:**

1. **Capture** the task and optional business context  
2. **Classify** urgency and intent via your API  
3. **Route** structured outputs into CRM, ticketing, or automation  

This demo ships steps **1–2** with a **live HTTP round-trip**. Step **3** is the natural extension once you connect integrations.

---

## Tech stack

| Layer | Technology |
| ----- | ---------- |
| Frontend | Next.js (App Router), React, TypeScript, Tailwind CSS |
| Backend | FastAPI, Pydantic, Uvicorn |
| API | REST JSON — `POST /analyze-task` |

---

## Project structure

```text
fullstack-ai-dashboard/
├── backend/
│   ├── main.py           # FastAPI app, CORS, /analyze-task, /health
│   └── requirements.txt
├── frontend/
│   ├── app/              # Next.js App Router (pages, layout, components)
│   ├── lib/              # API URL helper and shared types
│   └── package.json
├── docs/
│   └── images/           # Screenshots for README / portfolio
├── README.md
└── .gitignore
```

---

## Setup — backend

**Requirements:** Python 3.10+ recommended.

```bash
cd backend
python -m venv .venv

# Windows PowerShell
.venv\Scripts\Activate.ps1

pip install -r requirements.txt
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

- API base: `http://127.0.0.1:8000`
- Interactive docs: `http://127.0.0.1:8000/docs`
- **Health check:** `GET /health` → `{"status":"ok"}`

---

## Setup — frontend

**Requirements:** Node.js 18+ (or current LTS).

```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:3000**. The UI posts to:

**`http://127.0.0.1:8000/analyze-task`**

**Optional:** copy `frontend/.env.example` to `frontend/.env.local` and set `NEXT_PUBLIC_API_URL` if the API base differs (ensure FastAPI CORS allows your frontend origin).

---

## API — `POST /analyze-task`

Analyzes a business task with optional context. **The backend uses deterministic placeholder rules today** — not an LLM — so you can demo the contract without API keys. Swap the handler for OpenAI, local models, or workflow runners while keeping the same JSON shape.

**Request:**

```json
{
  "task": "Customer asked about pricing and wants a demo.",
  "business_context": "Small SaaS company handling sales and support requests."
}
```

**Response:**

```json
{
  "summary": "Customer is interested in pricing and demo scheduling.",
  "priority": "high",
  "recommended_action": "Send pricing information and offer a demo call.",
  "suggested_tool": "crm_follow_up"
}
```

### `GET /health`

Liveness check.

---

## Current limitations (honest)

- **Placeholder intelligence:** No production AI — responses come from simple rules in Python.
- **No persistence:** Nothing is stored; reload clears UI state (except default form copy).
- **No auth / tenancy:** Local portfolio use only — do not route real customer data through this build unmodified.
- **Sidebar “workspace” links:** Visual shell + anchors; Integrations / Team / Billing / Settings are **UI previews**, not wired backends.

---

## Future expansion (examples)

- Drop in **OpenAI** or **open-weight** models behind the same FastAPI handler.
- Add **webhooks** or **queue workers** for async routing.
- Persist audits with **PostgreSQL** or **Redis** when you graduate past the demo.
- Optional **OAuth** and multi-tenant controls for a real deployment.

---

## Portfolio relevance

Demonstrates:

- **Product-grade dashboard UX** suitable for README screenshots  
- **Typed full-stack wiring** — React ↔ FastAPI with a documented API  
- **Clear evolution path** — swap placeholder logic without rewriting the frontend  

---

## License

Use and modify freely for portfolio and learning purposes.
