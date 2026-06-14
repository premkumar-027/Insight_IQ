import os
import httpx
import json
import pandas as pd
import numpy as np

def generate_dataset_insights(df: pd.DataFrame, dataset_name: str) -> list:
    """
    Generates a list of structured insights for the dataset by scanning for:
    - High correlation values
    - Columns with high missing rates
    - Columns with high skewness/outliers
    - Columns with high variance or dominance
    - Trend detection
    """
    insights = []
    
    # 1. Size insight
    insights.append({
        "title": "Dataset Volume",
        "category": "Overview",
        "description": f"The dataset '{dataset_name}' contains {len(df)} rows and {len(df.columns)} columns. Total memory usage is approximately {round(df.memory_usage(deep=True).sum() / (1024*1024), 2)} MB.",
        "type": "info"
    })
    
    # 2. Missing values insight
    null_counts = df.isnull().sum()
    high_nulls = null_counts[null_counts > len(df) * 0.1]
    if not high_nulls.empty:
        null_list = [f"'{col}' ({round(val/len(df)*100, 1)}%)" for col, val in high_nulls.items()]
        insights.append({
            "title": "High Missing Data Rates",
            "category": "Quality",
            "description": f"The following columns have missing rates above 10%: {', '.join(null_list)}. This might require cleaning or imputation prior to modeling.",
            "type": "warning"
        })
    else:
        insights.append({
            "title": "Excellent Data Integrity",
            "category": "Quality",
            "description": "All columns have missing rates below 10%, indicating high overall data completeness.",
            "type": "success"
        })
        
    # 3. Correlation insight (numerical columns)
    num_cols = df.select_dtypes(include=[np.number]).columns
    if len(num_cols) >= 2:
        corr_matrix = df[num_cols].corr()
        # Find strongest positive/negative correlations (excluding diagonal)
        corrs = []
        for i in range(len(num_cols)):
            for j in range(i+1, len(num_cols)):
                col1, col2 = num_cols[i], num_cols[j]
                val = corr_matrix.loc[col1, col2]
                if not np.isnan(val) and abs(val) > 0.4:
                    corrs.append((col1, col2, val))
                    
        corrs = sorted(corrs, key=lambda x: abs(x[2]), reverse=True)
        if corrs:
            c1, c2, val = corrs[0]
            direction = "positive" if val > 0 else "negative"
            strength = "strong" if abs(val) > 0.7 else "moderate"
            insights.append({
                "title": f"Linear Relationship Detected",
                "category": "Correlation",
                "description": f"There is a {strength} {direction} correlation ({round(val, 2)}) between '{c1}' and '{c2}'. Changes in one are likely associated with proportional shifts in the other.",
                "type": "info"
            })
            
    # 4. Outliers insight
    num_cols = df.select_dtypes(include=[np.number]).columns
    outlier_cols = []
    for col in num_cols:
        col_data = df[col].dropna()
        if len(col_data) > 0:
            q1 = col_data.quantile(0.25)
            q3 = col_data.quantile(0.75)
            iqr = q3 - q1
            lower = q1 - 1.5 * iqr
            upper = q3 + 1.5 * iqr
            outlier_count = ((col_data < lower) | (col_data > upper)).sum()
            if outlier_count > len(col_data) * 0.03:
                outlier_cols.append(f"'{col}' ({outlier_count} outliers)")
                
    if outlier_cols:
        insights.append({
            "title": "Anomaly Warning",
            "category": "Outliers",
            "description": f"Significant outlier counts detected in: {', '.join(outlier_cols)}. Consider robust scaling or filtering outliers before statistical analysis.",
            "type": "warning"
        })
        
    # 5. Dominant Category Insight
    cat_cols = df.select_dtypes(exclude=[np.number]).columns
    dominant_cats = []
    for col in cat_cols:
        counts = df[col].dropna().value_counts()
        if not counts.empty:
            top_cat = counts.index[0]
            top_val = counts.iloc[0]
            ratio = top_val / len(df)
            if ratio > 0.4:
                dominant_cats.append((col, str(top_cat), round(ratio * 100, 1)))
                
    if dominant_cats:
        col, cat, pct = dominant_cats[0]
        insights.append({
            "title": "High Concentration",
            "category": "Distribution",
            "description": f"In column '{col}', the value '{cat}' dominates, accounting for {pct}% of all records.",
            "type": "info"
        })
        
    return insights

async def query_llm_insights(df: pd.DataFrame, question: str, api_key: str = None, provider: str = "openai") -> str:
    """
    Asks the LLM about the data.
    Falls back to environment variable keys, then local offline agent.
    """
    schema_info = {col: str(df[col].dtype) for col in df.columns}
    row_count = len(df)

    # Use per-request key OR fall back to environment variables
    effective_key = api_key or None
    effective_provider = provider

    if not effective_key:
        # Try env vars in priority order: Gemini first (free tier), then OpenAI
        env_gemini = os.environ.get('GEMINI_API_KEY') or os.environ.get('GOOGLE_API_KEY')
        env_openai = os.environ.get('OPENAI_API_KEY')
        if env_gemini:
            effective_key = env_gemini
            effective_provider = 'gemini'
        elif env_openai:
            effective_key = env_openai
            effective_provider = 'openai'

    if effective_key:
        try:
            if effective_provider == "openai":
                return await _call_openai(schema_info, row_count, question, effective_key)
            elif effective_provider == "gemini":
                return await _call_gemini(schema_info, row_count, question, effective_key)
        except Exception as e:
            return f"### API Connection Error\n\nFailed to contact **{effective_provider.upper()}** API.\n\n**Error:** `{str(e)}`\n\nPlease verify your API key in the Settings tab."

    # No key available — use local fallback agent
    return _local_rule_agent(df, schema_info, row_count, question)

async def _call_openai(schema_info: dict, row_count: int, question: str, api_key: str) -> str:
    url = "https://api.openai.com/v1/chat/completions"
    headers = {
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json"
    }
    payload = {
        "model": "gpt-4o-mini",
        "messages": [
            {
                "role": "system",
                "content": f"You are InsightIQ AI, an enterprise data analyst. You have access to a dataset containing {row_count} rows. Schema: {json.dumps(schema_info)}. "
                           f"You can write SQL queries (using DuckDB dialect), Python pandas snippets, or provide natural language analytics. "
                           f"Always return clean markdown. Under the SQL or Python snippet, explain your reasoning."
            },
            {"role": "user", "content": question}
        ],
        "temperature": 0.2
    }
    async with httpx.AsyncClient() as client:
        response = await client.post(url, headers=headers, json=payload, timeout=20.0)
        response_json = response.json()
        if response.status_code != 200:
            error_msg = response_json.get("error", {}).get("message", "Unknown OpenAI API Error")
            raise Exception(f"OpenAI Error ({response.status_code}): {error_msg}")
        return response_json["choices"][0]["message"]["content"]

async def _call_gemini(schema_info: dict, row_count: int, question: str, api_key: str) -> str:
    url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key={api_key}"
    headers = {"Content-Type": "application/json"}
    prompt = f"You are InsightIQ AI, an enterprise data analyst. You have access to a dataset containing {row_count} rows. Schema: {json.dumps(schema_info)}. " \
             f"Answer this question: '{question}'. You can write SQL queries (using DuckDB dialect), Python pandas snippets, or provide natural language analytics. " \
             f"Always return clean markdown. Under the SQL or Python snippet, explain your reasoning."
    payload = {
        "contents": [{"parts": [{"text": prompt}]}]
    }
    async with httpx.AsyncClient() as client:
        response = await client.post(url, headers=headers, json=payload, timeout=20.0)
        response_json = response.json()
        if response.status_code != 200:
            error_msg = response_json.get("error", {}).get("message", "Unknown Gemini API Error")
            raise Exception(f"Gemini Error ({response.status_code}): {error_msg}")
        return response_json["candidates"][0]["content"]["parts"][0]["text"]

def _local_rule_agent(df: pd.DataFrame, schema_info: dict, row_count: int, question: str) -> str:
    """Smart offline rule-based agent matching typical analytics queries."""
    q_lower = question.lower()
    
    # Identify fields mentioned in the query
    matching_cols = []
    for col in df.columns:
        if col.lower() in q_lower:
            matching_cols.append(col)
            
    # Default message
    response = f"### InsightIQ AI (Offline Mode)\n\n"
    
    # Scenario 0: Greeting or Help
    if q_lower in ["hi", "hello", "hey", "help", "who are you"]:
        response += f"Hello! I am currently running in **offline mode** because no API key is configured.\n\n"
        response += f"I can still help you generate Python and SQL code based on your active dataset ({row_count} rows).\n\n"
        response += f"**Try asking me to:**\n"
        response += f"- *'Forecast sales over time'*\n"
        response += f"- *'Show a statistical summary'*\n"
        response += f"- *'Calculate the total revenue by region'*"
        return response

    response += f"I analyzed your request: **\"{question}\"** based on the active dataset ({row_count} rows).\n\n"
    
    # Scenario 1: Forecast request
    if "forecast" in q_lower or "predict" in q_lower or "future" in q_lower:
        num_cols = df.select_dtypes(include=[np.number]).columns.tolist()
        date_cols = [col for col in df.columns if 'date' in col.lower() or 'time' in col.lower() or str(df[col].dtype).startswith('datetime')]
        
        target = num_cols[0] if num_cols else "target"
        date_col = date_cols[0] if date_cols else "date"
        
        response += f"#### Python pandas & Scikit-Learn Forecasting Model\n"
        response += f"```python\nimport pandas as pd\nimport numpy as np\nfrom sklearn.linear_model import LinearRegression\n\n# Load and clean data\ndf = pd.read_csv('dataset.csv')\ndf['{date_col}'] = pd.to_datetime(df['{date_col}'])\ndf = df.sort_values('{date_col}').dropna(subset=['{target}'])\n\n# Group daily\ndf_daily = df.groupby(df['{date_col}'].dt.date)['{target}'].mean().reset_index()\n\n# Feature creation\ndf_daily['trend'] = np.arange(len(df_daily))\ndf_daily['month'] = pd.to_datetime(df_daily['{date_col}']).dt.month\n\n# Fit Linear Trend Model\nmodel = LinearRegression()\nmodel.fit(df_daily[['trend', 'month']], df_daily['{target}'])\n\n# Predict 30 days ahead\nfuture_trend = np.arange(len(df_daily), len(df_daily) + 30).reshape(-1, 1)\nfuture_months = np.array([12] * 30).reshape(-1, 1) # Example\npredictions = model.predict(np.hstack([future_trend, future_months]))\nprint('30-Day Forecast:', predictions)\n```\n\n"
        response += f"**Insights:**\n- The time series shows temporal patterns. To view detailed visual predictions, navigate to the **Forecasting** tab in the sidebar where you can toggle regression models and confidence intervals."
        return response

    # Scenario 2: Summarize or Describe
    if "summar" in q_lower or "describe" in q_lower or "stats" in q_lower or "info" in q_lower:
        response += f"#### Dataset Overview & Statistics\n"
        response += f"Here is a summary of the dataset schema:\n"
        response += "| Column Name | Data Type | Missing Count | Unique Values |\n"
        response += "| --- | --- | --- | --- |\n"
        for col, dtype in schema_info.items():
            nulls = int(df[col].isnull().sum())
            uniques = int(df[col].nunique())
            response += f"| `{col}` | {dtype} | {nulls} | {uniques} |\n"
            
        response += f"\n**Suggested Actions:**\n"
        response += f"1. Use the **Data Preview** tab to review row-level values.\n"
        response += f"2. Open the **Data Quality** tab to detect anomalies, outliers, and duplicates."
        return response

    # Scenario 3: Aggregation / Group By (e.g. "sales by region")
    num_cols = df.select_dtypes(include=[np.number]).columns.tolist()
    cat_cols = df.select_dtypes(exclude=[np.number]).columns.tolist()
    
    target_val = num_cols[0] if num_cols else None
    group_val = cat_cols[0] if cat_cols else None
    
    # Try to find specific columns from question
    for col in df.columns:
        if col.lower() in q_lower:
            if col in num_cols:
                target_val = col
            else:
                group_val = col
                
    if target_val and group_val:
        response += f"#### DuckDB SQL Query\n"
        response += f"```sql\nSELECT \n    \"{group_val}\", \n    SUM(\"{target_val}\") AS \"total_{target_val.lower()}\",\n    ROUND(AVG(\"{target_val}\"), 2) AS \"avg_{target_val.lower()}\"\nFROM dataset\nGROUP BY \"{group_val}\"\nORDER BY \"total_{target_val.lower()}\" DESC;\n```\n\n"
        response += f"#### Python Pandas snippet\n"
        response += f"```python\nimport pandas as pd\n\ndf = pd.read_csv('dataset.csv')\nsummary_df = df.groupby('{group_val}')['{target_val}'].agg(['sum', 'mean']).reset_index()\nsummary_df = summary_df.sort_values(by='sum', ascending=False)\nprint(summary_df)\n```\n\n"
        
        # Calculate a quick sample group-by to show real results!
        try:
            real_sum = df.groupby(group_val)[target_val].sum().sort_values(ascending=False).head(5)
            response += f"**Sample Real Results (Top 5 groups):**\n"
            for k, v in real_sum.items():
                response += f"- **{k}**: Total {target_val} = `{round(float(v), 2)}`\n"
        except Exception:
            pass
            
        return response
        
    # Scenario 4: Default generic answer
    response += f"#### DuckDB SQL Workbench Template\n"
    response += f"```sql\n-- Query all columns, limiting to 50 rows\nSELECT * FROM dataset LIMIT 50;\n```\n\n"
    response += f"**General Insights:**\n"
    response += f"- The columns in the dataset are: {', '.join([f'`{c}`' for c in df.columns])}.\n"
    if num_cols:
        response += f"- Numerical analysis should focus on target variables like `{num_cols[0]}`.\n"
    if cat_cols:
        response += f"- Categorical segmentation is available via fields like `{cat_cols[0]}`.\n"
    response += f"\nFeel free to ask specific questions such as *'Show total {num_cols[0]} by {cat_cols[0]}'* or *'forecast {num_cols[0]} over time'* to get customized query scripts!"
    
    return response
