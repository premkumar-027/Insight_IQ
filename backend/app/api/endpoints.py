import os
import shutil
import uuid
import pandas as pd
import numpy as np
from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from fastapi.responses import JSONResponse
from pydantic import BaseModel
import duckdb
from sklearn.cluster import KMeans
from sklearn.decomposition import PCA
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier, RandomForestRegressor
from sklearn.metrics import accuracy_score, precision_recall_fscore_support, mean_absolute_error, root_mean_squared_error, r2_score

from app.core.analyzer import load_dataset, analyze_dataset, compute_quality_score, compute_summary_statistics
from app.core.forecaster import run_time_series_forecast
from app.core.ai_engine import generate_dataset_insights, query_llm_insights

router = APIRouter()

# Global in-memory dataset storage
DATASETS = {}
METADATA = {}

# Directory to save uploads
CACHE_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "cache")
os.makedirs(CACHE_DIR, exist_ok=True)

# Helper to create sample datasets on server startup
def create_sample_datasets():
    # 1. Superstore Sales Sample
    sales_path = os.path.join(CACHE_DIR, "superstore_sales.csv")
    if not os.path.exists(sales_path):
        dates = pd.date_range(start="2024-01-01", periods=200, freq="D")
        regions = ["North", "South", "East", "West"]
        categories = ["Technology", "Furniture", "Office Supplies"]
        np.random.seed(42)
        
        df_sales = pd.DataFrame({
            "Order_Date": dates,
            "Region": np.random.choice(regions, size=200),
            "Category": np.random.choice(categories, size=200),
            "Sales": np.random.uniform(50.0, 1200.0, size=200).round(2),
            "Quantity": np.random.randint(1, 10, size=200),
            "Discount": np.random.choice([0.0, 0.1, 0.2, 0.3], size=200, p=[0.6, 0.2, 0.1, 0.1])
        })
        # Add Profit column
        df_sales["Profit"] = (df_sales["Sales"] * (0.3 - df_sales["Discount"]) + np.random.normal(0, 10, 200)).round(2)
        df_sales.to_csv(sales_path, index=False)
        
    # 2. SaaS Customer Churn Sample
    churn_path = os.path.join(CACHE_DIR, "customer_churn.csv")
    if not os.path.exists(churn_path):
        np.random.seed(101)
        n = 150
        df_churn = pd.DataFrame({
            "CustomerID": [f"USR{1000+i}" for i in range(n)],
            "Age": np.random.randint(18, 65, size=n),
            "Tenure_Months": np.random.randint(1, 72, size=n),
            "Monthly_Charges": np.random.uniform(15.0, 150.0, size=n).round(2),
            "Total_Charges": lambda df: (df["Tenure_Months"] * df["Monthly_Charges"]).round(2), # evaluated below
            "Contract_Type": np.random.choice(["Month-to-month", "One year", "Two year"], size=n, p=[0.5, 0.3, 0.2]),
            "Support_Tickets": np.random.randint(0, 12, size=n),
            "Churned": np.random.choice([0, 1], size=n, p=[0.8, 0.2])
        })
        df_churn["Total_Charges"] = (df_churn["Tenure_Months"] * df_churn["Monthly_Charges"] + np.random.normal(0, 5, n)).round(2)
        # Fix negative total charges
        df_churn["Total_Charges"] = df_churn["Total_Charges"].clip(lower=15.0)
        df_churn.to_csv(churn_path, index=False)

# Populate preloaded samples
create_sample_datasets()

@router.post("/upload")
async def upload_dataset_api(file: UploadFile = File(...)):
    """Uploads a dataset file and parses it into memory."""
    try:
        # Save file to cache
        file_id = "current"
        file_ext = os.path.splitext(file.filename)[1]
        saved_path = os.path.join(CACHE_DIR, f"{file_id}{file_ext}")
        
        with open(saved_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
            
        df = load_dataset(saved_path)
        DATASETS[file_id] = df
        
        # Compute analysis
        overview = analyze_dataset(df)
        METADATA[file_id] = {
            "filename": file.filename,
            "overview": overview
        }
        
        return {"status": "success", "filename": file.filename, "overview": overview}
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to process file: {str(e)}")

@router.post("/load-sample")
async def load_sample_dataset(name: str = Form(...)):
    """Loads one of the pre-loaded server sample datasets."""
    file_id = "current"
    sample_file = f"{name}.csv"
    sample_path = os.path.join(CACHE_DIR, sample_file)
    
    if not os.path.exists(sample_path):
        # Trigger creation just in case
        create_sample_datasets()
        if not os.path.exists(sample_path):
            raise HTTPException(status_code=404, detail=f"Sample dataset '{name}' not found.")
        
    try:
        df = pd.read_csv(sample_path)
        DATASETS[file_id] = df
        
        overview = analyze_dataset(df)
        METADATA[file_id] = {
            "filename": f"{name.replace('_', ' ').title()} Sample",
            "overview": overview
        }
        
        return {"status": "success", "filename": METADATA[file_id]["filename"], "overview": overview}
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to load sample: {str(e)}")

@router.get("/preview")
async def get_preview():
    """Returns the first 100 rows and metadata of the active dataset."""
    df = DATASETS.get("current")
    if df is None:
        raise HTTPException(status_code=400, detail="No active dataset. Please upload a dataset first.")
        
    # Replace NaN/Inf with None/null for JSON safety
    df_clean = df.head(100).replace([np.inf, -np.inf], np.nan)
    # Convert dates to string representation
    for col in df_clean.columns:
        if pd.api.types.is_datetime64_any_dtype(df_clean[col]):
            df_clean[col] = df_clean[col].dt.strftime('%Y-%m-%d %H:%M:%S')
            
    records = df_clean.to_dict(orient="records")
    # Clean float elements that are NaN to None
    records_clean = [{k: (None if (isinstance(v, float) and np.isnan(v)) else v) for k, v in r.items()} for r in records]
    
    return {
        "filename": METADATA["current"]["filename"],
        "columns": list(df.columns),
        "data_types": {col: str(dtype) for col, dtype in df.dtypes.items()},
        "rows": records_clean,
        "total_rows": len(df)
    }

@router.get("/quality")
async def get_data_quality():
    """Returns the Data Quality Score and detail report."""
    df = DATASETS.get("current")
    if df is None:
        raise HTTPException(status_code=400, detail="No active dataset.")
        
    report = compute_quality_score(df)
    return report

@router.get("/stats")
async def get_statistics():
    """Returns the calculated summary statistics."""
    df = DATASETS.get("current")
    if df is None:
        raise HTTPException(status_code=400, detail="No active dataset.")
        
    stats = compute_summary_statistics(df)
    return stats

class QueryRequest(BaseModel):
    sql: str

@router.post("/query")
async def execute_query(payload: QueryRequest):
    """Executes a custom SQL query via DuckDB on the active dataset."""
    df = DATASETS.get("current")
    if df is None:
        raise HTTPException(status_code=400, detail="No active dataset.")
        
    try:
        # Register the active DataFrame as a DuckDB view named 'df'
        con = duckdb.connect()
        con.register("df", df)
        res_df = con.execute(payload.sql).df()
        con.close()
        
        # Replace NaN/Inf
        res_df_clean = res_df.head(200).replace([np.inf, -np.inf], np.nan)
        for col in res_df_clean.columns:
            if pd.api.types.is_datetime64_any_dtype(res_df_clean[col]):
                res_df_clean[col] = res_df_clean[col].dt.strftime('%Y-%m-%d %H:%M:%S')
                
        records = res_df_clean.to_dict(orient="records")
        records_clean = [{k: (None if (isinstance(v, float) and np.isnan(v)) else v) for k, v in r.items()} for r in records]
        
        return {
            "status": "success",
            "columns": list(res_df.columns),
            "rows": records_clean,
            "total_count": len(res_df)
        }
    except Exception as e:
        return JSONResponse(status_code=400, content={"status": "error", "detail": str(e)})

class ForecastRequest(BaseModel):
    time_column: str
    target_column: str
    horizon: int = 30
    model: str = "linear"

@router.post("/forecast")
async def forecast_api(payload: ForecastRequest):
    """Fits and predicts time series."""
    df = DATASETS.get("current")
    if df is None:
        raise HTTPException(status_code=400, detail="No active dataset.")
        
    try:
        results = run_time_series_forecast(
            df=df,
            time_col=payload.time_column,
            target_col=payload.target_column,
            horizon=payload.horizon,
            model_type=payload.model
        )
        return results
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

class ScienceRequest(BaseModel):
    task: str  # 'classification', 'regression', 'clustering'
    features: list
    target: str = None
    clusters: int = 3

@router.post("/science")
async def data_science_api(payload: ScienceRequest):
    """Trains classification, regression, or clustering model and returns validation scores."""
    df = DATASETS.get("current")
    if df is None:
        raise HTTPException(status_code=400, detail="No active dataset.")
        
    if not payload.features:
        raise HTTPException(status_code=400, detail="Please select at least one feature.")
        
    try:
        # Filter and clean features
        cols_to_use = payload.features.copy()
        if payload.target and payload.target not in cols_to_use:
            cols_to_use.append(payload.target)
            
        df_ml = df[cols_to_use].dropna().copy()
        if len(df_ml) < 10:
            raise ValueError("Insufficient rows (minimum 10 rows required after dropping missing values) to fit models.")
            
        # One-hot encode categorical features
        X = df_ml[payload.features]
        X = pd.get_dummies(X, drop_first=True)
        
        # 1. Clustering Task
        if payload.task == 'clustering':
            kmeans = KMeans(n_clusters=payload.clusters, random_state=42)
            labels = kmeans.fit_predict(X)
            
            # Map features to a 2D space for plotting
            if X.shape[1] > 2:
                pca = PCA(n_components=2)
                x_pca = pca.fit_transform(X)
                plot_data = [{"x": float(row[0]), "y": float(row[1]), "cluster": int(labels[i])} for i, row in enumerate(x_pca)]
            else:
                # If 1 or 2 features, just use them directly
                feat1 = X.columns[0]
                feat2 = X.columns[1] if X.shape[1] > 1 else X.columns[0]
                plot_data = [{"x": float(X.iloc[i][feat1]), "y": float(X.iloc[i][feat2]), "cluster": int(labels[i])} for i in range(len(X))]
                
            return {
                "task": "clustering",
                "plot_data": plot_data[:500],  # Limit points for UI chart performance
                "metrics": {
                    "inertia": float(kmeans.inertia_),
                    "features_used": list(X.columns)
                }
            }
            
        # 2. Supervised Target Check
        if not payload.target:
            raise ValueError("Target column must be specified for classification or regression.")
            
        y = df_ml[payload.target]
        
        # Train / Test split
        X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
        
        # 3. Classification Task
        if payload.task == 'classification':
            # Encode target if it is object
            if y_train.dtype == 'object':
                y_train = y_train.astype('category').cat.codes
                y_test = y_test.astype('category').cat.codes
                
            clf = RandomForestClassifier(n_estimators=100, random_state=42)
            clf.fit(X_train, y_train)
            preds = clf.predict(X_test)
            
            acc = accuracy_score(y_test, preds)
            prec, rec, f1, _ = precision_recall_fscore_support(y_test, preds, average='weighted', zero_division=0)
            
            # Feature importance
            importance = clf.feature_importances_
            feat_imp = [{"feature": col, "importance": float(importance[i])} for i, col in enumerate(X.columns)]
            feat_imp = sorted(feat_imp, key=lambda x: x["importance"], reverse=True)
            
            return {
                "task": "classification",
                "metrics": {
                    "accuracy": round(float(acc), 4),
                    "precision": round(float(prec), 4),
                    "recall": round(float(rec), 4),
                    "f1_score": round(float(f1), 4)
                },
                "feature_importance": feat_imp[:10]
            }
            
        # 4. Regression Task
        elif payload.task == 'regression':
            reg = RandomForestRegressor(n_estimators=100, random_state=42)
            reg.fit(X_train, y_train)
            preds = reg.predict(X_test)
            
            mae = mean_absolute_error(y_test, preds)
            rmse = root_mean_squared_error(y_test, preds)
            r2 = r2_score(y_test, preds)
            
            # Feature importance
            importance = reg.feature_importances_
            feat_imp = [{"feature": col, "importance": float(importance[i])} for i, col in enumerate(X.columns)]
            feat_imp = sorted(feat_imp, key=lambda x: x["importance"], reverse=True)
            
            return {
                "task": "regression",
                "metrics": {
                    "mae": round(float(mae), 4),
                    "rmse": round(float(rmse), 4),
                    "r2_score": round(float(r2), 4)
                },
                "feature_importance": feat_imp[:10]
            }
            
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.get("/ai/insights")
async def get_ai_insights():
    """Generates general dataset insights."""
    df = DATASETS.get("current")
    if df is None:
        raise HTTPException(status_code=400, detail="No active dataset.")
        
    filename = METADATA["current"]["filename"]
    insights = generate_dataset_insights(df, filename)
    return {"insights": insights}

class ChatRequest(BaseModel):
    message: str
    api_key: str = None
    provider: str = "openai"

@router.post("/ai/chat")
async def chat_api(payload: ChatRequest):
    """Chat endpoint for Q&A with data."""
    df = DATASETS.get("current")
    if df is None:
        raise HTTPException(status_code=400, detail="No active dataset.")
        
    response = await query_llm_insights(
        df=df,
        question=payload.message,
        api_key=payload.api_key,
        provider=payload.provider
    )
    return {"response": response}
