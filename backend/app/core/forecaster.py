import pandas as pd
import numpy as np
from sklearn.linear_model import LinearRegression, Ridge, Lasso
from sklearn.ensemble import RandomForestRegressor, GradientBoostingRegressor
from sklearn.svm import SVR
from sklearn.metrics import mean_absolute_error, root_mean_squared_error, r2_score

def run_time_series_forecast(df: pd.DataFrame, time_col: str, target_col: str, horizon: int = 30, model_type: str = 'linear') -> dict:
    """
    Performs a univariate time series forecast on df[target_col] using df[time_col]
    as the index. Supports 'linear' and 'random_forest'.
    
    Returns a dict with historical values, forecasted future values (with confidence bounds), and metrics.
    """
    # Clean dataset
    df_clean = df[[time_col, target_col]].dropna().copy()
    
    # Parse dates
    df_clean[time_col] = pd.to_datetime(df_clean[time_col])
    df_clean = df_clean.sort_values(time_col).reset_index(drop=True)
    
    # Aggregate to daily or appropriate frequency to make it regular if duplicate timestamps exist
    # Let's group by date and take the mean
    df_grouped = df_clean.groupby(df_clean[time_col].dt.date)[target_col].mean().reset_index()
    df_grouped[time_col] = pd.to_datetime(df_grouped[time_col])
    
    if len(df_grouped) < 5:
        raise ValueError("Dataset has too few historical dates (minimum 5 required) for forecasting.")
        
    # Infer frequency
    inferred_freq = pd.infer_freq(df_grouped[time_col])
    if not inferred_freq:
        # Fallback to daily
        inferred_freq = 'D'
    
    # Fill missing dates in between
    df_grouped = df_grouped.set_index(time_col).asfreq(inferred_freq).interpolate(method='linear').reset_index()
    
    # Feature engineering for forecasting:
    # 1. Trend (numerical index)
    # 2. Seasonality (dayofweek, month, day)
    # 3. Lag features (t-1, t-2, t-3)
    df_grouped['trend'] = np.arange(len(df_grouped))
    df_grouped['month'] = df_grouped[time_col].dt.month
    df_grouped['dayofweek'] = df_grouped[time_col].dt.dayofweek
    
    # Lags
    df_grouped['lag_1'] = df_grouped[target_col].shift(1)
    df_grouped['lag_2'] = df_grouped[target_col].shift(2)
    df_grouped['lag_3'] = df_grouped[target_col].shift(3)
    
    # Drop rows with NaN from shift
    df_train = df_grouped.dropna().copy()
    
    if len(df_train) < 3:
        # If lags created too many NaNs, fall back to trend only
        df_train = df_grouped.copy()
        features = ['trend', 'month', 'dayofweek']
    else:
        features = ['trend', 'month', 'dayofweek', 'lag_1', 'lag_2', 'lag_3']
        
    X = df_train[features]
    y = df_train[target_col]
    
    # Model Selection
    if model_type == 'random_forest':
        model = RandomForestRegressor(n_estimators=100, random_state=42)
    elif model_type == 'gradient_boosting':
        model = GradientBoostingRegressor(n_estimators=100, random_state=42)
    elif model_type == 'ridge':
        model = Ridge(alpha=1.0)
    elif model_type == 'lasso':
        model = Lasso(alpha=0.1)
    elif model_type == 'svr':
        model = SVR(kernel='rbf', C=100, gamma=0.1, epsilon=.1)
    else:
        model = LinearRegression()
        
    # Train / Test split for metrics
    split_idx = int(len(df_train) * 0.8)
    if split_idx > 2:
        X_tr, X_te = X.iloc[:split_idx], X.iloc[split_idx:]
        y_tr, y_te = y.iloc[:split_idx], y.iloc[split_idx:]
        
        if model_type == 'random_forest':
            eval_model = RandomForestRegressor(n_estimators=50, random_state=42)
        elif model_type == 'gradient_boosting':
            eval_model = GradientBoostingRegressor(n_estimators=50, random_state=42)
        elif model_type == 'ridge':
            eval_model = Ridge(alpha=1.0)
        elif model_type == 'lasso':
            eval_model = Lasso(alpha=0.1)
        elif model_type == 'svr':
            eval_model = SVR(kernel='rbf', C=100, gamma=0.1, epsilon=.1)
        else:
            eval_model = LinearRegression()
        eval_model.fit(X_tr, y_tr)
        preds = eval_model.predict(X_te)
        
        mae = float(mean_absolute_error(y_te, preds))
        rmse = float(root_mean_squared_error(y_te, preds))
        r2 = float(r2_score(y_te, preds))
    else:
        mae, rmse, r2 = 0.0, 0.0, 0.0
        
    # Fit full model
    model.fit(X, y)
    
    # Calculate residuals standard deviation for confidence interval
    residuals = y - model.predict(X)
    residual_std = float(np.std(residuals)) if len(residuals) > 1 else 0.0
    
    # Forecast future points iteratively (recursive forecasting due to lag features)
    last_row = df_grouped.iloc[-1]
    future_dates = pd.date_range(start=df_grouped[time_col].iloc[-1], periods=horizon + 1, freq=inferred_freq)[1:]
    
    forecast_results = []
    current_lags = [
        float(last_row[target_col]),
        float(last_row['lag_1']) if 'lag_1' in last_row else float(last_row[target_col]),
        float(last_row['lag_2']) if 'lag_2' in last_row else float(last_row[target_col])
    ]
    
    current_trend = int(last_row['trend'])
    
    for i, date in enumerate(future_dates):
        current_trend += 1
        month_val = date.month
        dayofweek_val = date.dayofweek
        
        # Prepare feature vector
        if 'lag_1' in features:
            feats = np.array([current_trend, month_val, dayofweek_val, current_lags[0], current_lags[1], current_lags[2]]).reshape(1, -1)
        else:
            feats = np.array([current_trend, month_val, dayofweek_val]).reshape(1, -1)
            
        pred_val = float(model.predict(feats)[0])
        
        # Update lags for next recursive step
        current_lags = [pred_val] + current_lags[:-1]
        
        # Confidence interval: 95% CI is approx pred_val +/- 1.96 * residual_std * sqrt(i + 1)
        # Sqrt(i + 1) inflates the error further into the future
        margin = 1.96 * residual_std * np.sqrt(i + 1)
        
        forecast_results.append({
            "date": date.strftime('%Y-%m-%d'),
            "predicted": round(pred_val, 4),
            "lower": round(max(0.0, pred_val - margin), 4),
            "upper": round(pred_val + margin, 4)
        })
        
    # Compile historical data
    history = []
    for idx, row in df_grouped.iterrows():
        history.append({
            "date": row[time_col].strftime('%Y-%m-%d'),
            "actual": round(float(row[target_col]), 4)
        })
        
    return {
        "history": history,
        "forecast": forecast_results,
        "metrics": {
            "mae": round(mae, 4),
            "rmse": round(rmse, 4),
            "r2": round(r2, 4)
        },
        "model_used": model_type,
        "frequency": inferred_freq
    }
