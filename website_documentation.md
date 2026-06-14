# InsightIQ — Enterprise AI-Powered Data Analytics Platform

InsightIQ is a high-performance, enterprise-grade data analytics web application. It allows business intelligence teams, data scientists, and analysts to securely ingest raw datasets, perform rapid data exploration, execute standard SQL queries via an embedded database engine, build dynamic data visualizations, and leverage LLMs for conversational data intelligence.

---

## 🚀 Key Features & Capabilities

* **No-Code Data Ingestion (Vault)**: Supports uploading large CSV, Excel, JSON, Parquet, and XML datasets with real-time processing and metadata extraction.
* **Instant Quality Inspection**: Generates an overall Data Quality Score (0–100) based on duplicate rows, type mismatches, missing values, and potential outliers.
* **Interactive Data Explorer**: Displays paginated, sortable rows of the active dataset in the browser along with automated column type inference.
* **DuckDB SQL Workbench**: Allows writing and running complex SQL queries (`SELECT`, `JOIN`, `GROUP BY`) directly against uploaded datasets with sub-second execution.
* **Apache ECharts Visualizations**: Generates 16+ highly interactive visualization types (Bar, Line, Sankey, Treemaps, Heatmaps) with export capabilities.
* **Statistical Profiling**: Provides descriptive statistics (Mean, Median, Skewness, Kurtosis, Mode, IQR) and data distribution histograms.
* **AI Chat Assistant**: Uses advanced LLMs to answer natural language questions about the active dataset's schema and insights.

---

## 📐 System Architecture

Below is the high-level architecture of InsightIQ, showing the interaction between the user interface, backend services, and the data layers:

```mermaid
graph TD
    User([User / Analyst]) -->|Interacts| FE[Next.js 15 Client Web App]
    FE -->|API Requests| BE[FastAPI Backend API Server]
    FE -->|Auth & Dashboard Storage| DB[(Supabase PostgreSQL)]
    BE -->|Loads Data & Queries| DDB[(DuckDB In-Memory Engine)]
    BE -->|Conversational BI| AI[LLM API Services]
    BE -->|Trains Forecasting| ML[ML Forecasting Models]
```

---

## 📸 Platform Interface Gallery

### 1. Enterprise Landing Page
A dark-mode enterprise landing page featuring smooth animations, glowing accent elements, interactive product feature cards, live-rendered mock metrics, and a dynamic customer testimonial carousel.

![InsightIQ Landing Page](docs/images/landing_page.png)

---

### 2. Interactive Data Explorer
A clean dashboard interface presenting the imported rows of a dataset. It includes search functionality, pagination, metadata indicators (row and column counts), and inferred data types (e.g., `OBJECT`, `FLOAT64`, `INT64`).

![InsightIQ Data Explorer](docs/images/dashboard_explorer.png)

---

### 3. Dynamic Visualizations Center
Allows analysts to configure styles, X-axis, and Y-axis mappings to render responsive charts powered by Apache ECharts. Charts support real-time tooltips, zoom, and SVG/PNG exports.

![InsightIQ Visualizations](docs/images/dashboard_visualizations.png)

---

### 4. SQL Workbench (DuckDB)
An interactive SQL editor with syntax highlighting that executes queries directly on active datasets, displaying tabular query results instantly.

![InsightIQ SQL Workbench](docs/images/dashboard_sql.png)
