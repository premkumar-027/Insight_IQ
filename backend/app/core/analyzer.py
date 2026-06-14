import os
import pandas as pd
import numpy as np
import polars as pl
from scipy.stats import skew, kurtosis
import json

def load_dataset(file_path: str) -> pd.DataFrame:
    """Loads a dataset based on its file extension into a Pandas DataFrame."""
    ext = os.path.splitext(file_path)[1].lower()
    if ext == '.csv':
        return pd.read_csv(file_path)
    elif ext in ['.xlsx', '.xls']:
        return pd.read_excel(file_path)
    elif ext == '.json':
        try:
            return pd.read_json(file_path)
        except ValueError:
            # Try reading line-delimited json
            return pd.read_json(file_path, lines=True)
    elif ext == '.parquet':
        return pd.read_parquet(file_path)
    elif ext == '.feather':
        return pd.read_feather(file_path)
    elif ext == '.xml':
        return pd.read_xml(file_path)
    elif ext in ['.txt', '.tsv']:
        return pd.read_csv(file_path, sep=None, engine='python')
    else:
        raise ValueError(f"Unsupported file format: {ext}")

def analyze_dataset(df: pd.DataFrame) -> dict:
    """Computes high-level overview of the dataset."""
    row_count = len(df)
    col_count = len(df.columns)
    
    # Calculate memory usage in MB
    memory_usage = df.memory_usage(deep=True).sum() / (1024 * 1024)
    
    columns_info = []
    for col in df.columns:
        null_count = int(df[col].isnull().sum())
        null_percentage = (null_count / row_count) * 100 if row_count > 0 else 0
        unique_count = int(df[col].nunique())
        
        dtype = str(df[col].dtype)
        if dtype.startswith('int') or dtype.startswith('float'):
            col_type = 'numeric'
        elif dtype.startswith('datetime') or isinstance(df[col].dtype, pd.DatetimeTZDtype):
            col_type = 'datetime'
        elif dtype == 'bool':
            col_type = 'boolean'
        else:
            col_type = 'categorical'
            
        columns_info.append({
            "name": col,
            "type": col_type,
            "raw_type": dtype,
            "null_count": null_count,
            "null_percentage": round(null_percentage, 2),
            "unique_count": unique_count
        })
        
    duplicate_rows = int(df.duplicated().sum())
    duplicate_percentage = (duplicate_rows / row_count) * 100 if row_count > 0 else 0
    
    return {
        "row_count": row_count,
        "column_count": col_count,
        "memory_usage_mb": round(memory_usage, 2),
        "columns": columns_info,
        "duplicate_rows": duplicate_rows,
        "duplicate_percentage": round(duplicate_percentage, 2)
    }

def compute_quality_score(df: pd.DataFrame) -> dict:
    """
    Computes a Data Quality Score between 0 and 100 based on:
    - Missing values (30%)
    - Duplicate rows (20%)
    - Outliers in numerical columns (20%)
    - Entirely null columns (10%)
    - Mixed type consistency (20%)
    """
    row_count = len(df)
    if row_count == 0:
        return {"score": 0, "issues": ["Empty dataset"]}
        
    issues = []
    
    # 1. Missing values
    total_cells = row_count * len(df.columns)
    total_nulls = int(df.isnull().sum().sum())
    missing_ratio = total_nulls / total_cells if total_cells > 0 else 0
    missing_score = (1 - missing_ratio) * 100
    if missing_ratio > 0.05:
        issues.append({
            "type": "missing_values",
            "severity": "medium" if missing_ratio < 0.2 else "high",
            "message": f"Dataset has {total_nulls} missing cells ({round(missing_ratio * 100, 2)}% missing rate)."
        })
        
    # 2. Duplicate rows
    dup_count = int(df.duplicated().sum())
    dup_ratio = dup_count / row_count
    duplicate_score = (1 - dup_ratio) * 100
    if dup_count > 0:
        issues.append({
            "type": "duplicate_rows",
            "severity": "low" if dup_ratio < 0.05 else "medium",
            "message": f"Dataset contains {dup_count} duplicate rows ({round(dup_ratio * 100, 2)}% redundancy)."
        })
        
    # 3. Entirely null columns
    null_cols = [col for col in df.columns if df[col].isnull().all()]
    null_cols_ratio = len(null_cols) / len(df.columns) if len(df.columns) > 0 else 0
    null_cols_score = (1 - null_cols_ratio) * 100
    if null_cols:
        issues.append({
            "type": "empty_columns",
            "severity": "medium",
            "message": f"The following columns are completely empty: {', '.join(null_cols)}."
        })
        
    # 4. Outliers (numerical columns)
    num_cols = df.select_dtypes(include=[np.number]).columns
    outlier_cells = 0
    total_num_cells = len(num_cols) * row_count
    
    outlier_details = []
    for col in num_cols:
        col_data = df[col].dropna()
        if len(col_data) > 0:
            q1 = col_data.quantile(0.25)
            q3 = col_data.quantile(0.75)
            iqr = q3 - q1
            lower_bound = q1 - 1.5 * iqr
            upper_bound = q3 + 1.5 * iqr
            col_outliers = ((col_data < lower_bound) | (col_data > upper_bound)).sum()
            outlier_cells += col_outliers
            if col_outliers > 0:
                outlier_details.append({
                    "column": col,
                    "count": int(col_outliers),
                    "percentage": round((col_outliers / row_count) * 100, 2)
                })
                
    outlier_ratio = outlier_cells / total_num_cells if total_num_cells > 0 else 0
    outlier_score = (1 - outlier_ratio) * 100
    if outlier_ratio > 0.02:
        issues.append({
            "type": "outliers",
            "severity": "low" if outlier_ratio < 0.05 else "medium",
            "message": f"Detected outliers in {len(outlier_details)} numerical columns ({round(outlier_ratio * 100, 2)}% of numeric entries)."
        })

    # 5. Type Consistency / Mixed Formats
    # We check string columns that contain numbers or invalid date text mixes
    mixed_cols = 0
    for col in df.columns:
        if df[col].dtype == 'object':
            # Count elements that can be parsed as numbers vs those that are text strings
            data_str = df[col].dropna().astype(str)
            numeric_like = pd.to_numeric(data_str, errors='coerce').notnull().sum()
            if 0 < numeric_like < len(data_str) * 0.9 and numeric_like > len(data_str) * 0.1:
                mixed_cols += 1
                issues.append({
                    "type": "mixed_types",
                    "severity": "low",
                    "message": f"Column '{col}' has mixed data types (mix of numeric-like values and string text)."
                })
                
    consistency_score = (1 - (mixed_cols / len(df.columns))) * 100 if len(df.columns) > 0 else 100
    
    # Calculate weighted final score
    final_score = (
        (missing_score * 0.3) +
        (duplicate_score * 0.2) +
        (null_cols_score * 0.1) +
        (outlier_score * 0.2) +
        (consistency_score * 0.2)
    )
    
    return {
        "score": int(round(final_score)),
        "issues": issues,
        "outlier_summary": outlier_details,
        "missing_by_column": {col: int(df[col].isnull().sum()) for col in df.columns}
    }

def compute_summary_statistics(df: pd.DataFrame) -> dict:
    """Computes exhaustive summary statistics for all columns in the DataFrame."""
    stats = {}
    for col in df.columns:
        col_data = df[col]
        null_count = int(col_data.isnull().sum())
        non_null_data = col_data.dropna()
        
        dtype = str(col_data.dtype)
        col_stats = {
            "null_count": null_count,
            "non_null_count": len(non_null_data)
        }
        
        if len(non_null_data) == 0:
            stats[col] = col_stats
            continue
            
        if dtype.startswith('int') or dtype.startswith('float'):
            desc = non_null_data.describe()
            
            # Additional stats
            skew_val = float(skew(non_null_data)) if len(non_null_data) > 2 else 0.0
            kurt_val = float(kurtosis(non_null_data)) if len(non_null_data) > 2 else 0.0
            variance_val = float(non_null_data.var()) if len(non_null_data) > 1 else 0.0
            mode_series = non_null_data.mode()
            mode_val = float(mode_series.iloc[0]) if not mode_series.empty else 0.0
            
            col_stats.update({
                "mean": float(desc['mean']),
                "median": float(non_null_data.median()),
                "mode": mode_val,
                "min": float(desc['min']),
                "max": float(desc['max']),
                "variance": variance_val,
                "std_dev": float(desc['std']),
                "25th": float(desc['25%']),
                "50th": float(desc['50%']),
                "75th": float(desc['75%']),
                "skewness": skew_val if not np.isnan(skew_val) else 0.0,
                "kurtosis": kurt_val if not np.isnan(kurt_val) else 0.0,
                "is_numeric": True
            })
            
            # Compute histogram for numerical visualization
            hist_vals, bin_edges = np.histogram(non_null_data, bins=10)
            col_stats["histogram"] = {
                "values": hist_vals.tolist(),
                "bins": [round(float(x), 2) for x in bin_edges.tolist()]
            }
        else:
            value_counts = non_null_data.value_counts().head(10)
            col_stats.update({
                "unique_count": int(non_null_data.nunique()),
                "mode": str(non_null_data.mode().iloc[0]) if not non_null_data.mode().empty else "",
                "value_counts": {str(k): int(v) for k, v in value_counts.items()},
                "is_numeric": False
            })
            
        stats[col] = col_stats
        
    return stats
