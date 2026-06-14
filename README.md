# InsightIQ – Enterprise AI-Powered Data Analytics Platform

InsightIQ is an enterprise-grade SaaS web application designed to help modern organizations analyze raw data, construct visualizations, fit machine learning forecasting models, and interface with advanced LLMs for conversational business intelligence.

---

## Folder Structure

The project is structured as a full-stack monorepo:
```
Project_D_A/
├── README.md              # Deployment Guide and technical documentation
├── setup_workspace.py     # Workspace bootstrapping automation script
├── node-portable/         # Portable Node.js directory (Git ignored)
├── backend/               # FastAPI Server Application
│   ├── app/
│   │   ├── main.py        # FastAPI server entry point
│   │   ├── api/
│   │   │   └── endpoints.py # API request routing logic
│   │   ├── core/
│   │   │   ├── analyzer.py  # Summary statistics and Quality Score engine
│   │   │   ├── forecaster.py# Time-series ML forecasting models
│   │   │   └── ai_engine.py  # LLM connections and rule-based fallback engines
│   │   └── database/
│   ├── requirements.txt   # Python packages configuration
│   └── run.py             # Uvicorn boot runner script
└── frontend/              # Next.js 15 Client Web Application
    ├── src/
    │   ├── app/           # App Router pages (Landing and Dashboard workspace)
    │   ├── components/    # Reusable UI widgets and Apache ECharts wrappers
    │   ├── store/         # Zustand global state container
    │   └── utils/
    ├── package.json       # Node dependency sheet
    └── tailwind.config.ts # Responsive dark/light theme tokens configuration
```

---

## Database Schema (Supabase PostgreSQL)

To support saving dashboards, uploading data files, auditing operations, and multi-tenant authentication, run the following SQL schema inside your Supabase SQL editor:

```sql
-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. Profiles Table (Linked to Supabase Auth Users)
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  avatar_url text,
  api_provider text default 'openai', -- 'openai' | 'gemini'
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS on Profiles
alter table public.profiles enable row level security;

create policy "Users can view their own profile." on public.profiles
  for select using (auth.uid() = id);

create policy "Users can update their own profile." on public.profiles
  for update using (auth.uid() = id);

-- 2. Datasets Table (Linked to Supabase Storage file paths)
create table public.datasets (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users on delete cascade not null,
  filename text not null,
  file_path text not null, -- Supabase Storage bucket path
  row_count integer,
  column_count integer,
  file_size_bytes bigint,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS on Datasets
alter table public.datasets enable row level security;

create policy "Users can manage their own datasets." on public.datasets
  for all using (auth.uid() = user_id);

-- 3. Dashboards Table (Saves custom chart cards, positions, and filters)
create table public.dashboards (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users on delete cascade not null,
  dataset_id uuid references public.datasets on delete set null,
  name text not null,
  config jsonb default '{}'::jsonb not null, -- Stores widget layout arrays, types, and colors
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS on Dashboards
alter table public.dashboards enable row level security;

create policy "Users can manage their own dashboards." on public.dashboards
  for all using (auth.uid() = user_id);

-- 4. Audit Logs Table (For security monitoring)
create table public.audit_logs (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users on delete set null,
  action text not null, -- 'UPLOAD', 'SQL_QUERY', 'TRAIN_MODEL', 'FORECAST'
  metadata jsonb default '{}'::jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.audit_logs enable row level security;

create policy "Users can view their own audit logs." on public.audit_logs
  for select using (auth.uid() = user_id);
```

---

## API Structure

All request responses are in standard JSON. The key endpoints provided by the FastAPI backend include:

| Method | Endpoint | Request Payload / Params | Response Summary |
| --- | --- | --- | --- |
| `POST` | `/api/upload` | Form File (`file`) | Uploads dataset, saves to cache, returns column details. |
| `POST` | `/api/load-sample` | Form String (`name`) | Loads standard preloaded csv sample, returns dataset preview info. |
| `GET` | `/api/preview` | None | Returns first 100 rows, data types, and file metadata. |
| `GET` | `/api/quality` | None | Returns Quality Score (0-100), warning list, and missing rates. |
| `GET` | `/api/stats` | None | Returns Mean, Median, Mode, IQR, skewness, kurtosis, and histograms. |
| `POST` | `/api/query` | `{ "sql": "string" }` | Runs SQL via DuckDB on active dataset, returns rows. |
| `POST` | `/api/forecast` | `{ "time_column": "string", "target_column": "string", "horizon": 30 }` | Fits regression curve, returns historical and projected forecasts. |
| `POST` | `/api/science` | `{ "task": "clustering", "features": [], "clusters": 3 }` | Trains classification, regression, or clustering, returns scores. |
| `POST` | `/api/ai/chat` | `{ "message": "string", "api_key": "string" }` | Interacts with LLM assistant to answer queries on active schema. |

---

## Local Execution Guide

To boot and test the entire stack locally:

### 1. Backend Server Setup & Start
Navigate to the workspace root and verify the Python virtual environment has installed all requirements:
```powershell
# In PowerShell:
.\backend\venv\Scripts\python.exe .\backend\run.py
```
This runs the FastAPI application on `http://127.0.0.1:8000`.

### 2. Frontend Next.js Start
Prepend the local portable Node.js to your terminal's PATH environment variable and execute the developer build server:
```powershell
# In PowerShell:
$env:PATH = "C:\Users\premk\Desktop\DESK\Project_D_A\node-portable;" + $env:PATH
cd frontend
npm run dev
```
Open your browser to `http://localhost:3000` to interact with the platform.

---

## Deployment Guide (Cloud Setup)

### 1. Frontend: Deploying to Vercel
Vercel is the recommended hosting choice for Next.js 15:
1. Connect your GitHub repository to Vercel.
2. Select the `frontend` subfolder as the Root Directory.
3. Configure environment variables (e.g. `NEXT_PUBLIC_API_URL=https://your-backend.railway.app`).
4. Click **Deploy**. Vercel will build the frontend and serve it at a global edge CDN.

### 2. Backend: Deploying to Railway / Render
FastAPI is highly portable and runs inside standard containers:
1. Create a `Dockerfile` in the root or `backend/` directory:
   ```dockerfile
   FROM python:3.12-slim
   WORKDIR /app
   COPY backend/requirements.txt .
   RUN pip install --no-cache-dir -r requirements.txt
   COPY backend/ .
   EXPOSE 8000
   CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
   ```
2. Link your repository to **Railway** or **Render**.
3. Select the docker build option.
4. Set environment variables (e.g., `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `OPENAI_API_KEY`).
5. Deploy. The backend service will start and expose a public HTTPS URL.
