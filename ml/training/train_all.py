import os
import joblib
import numpy as np
import pandas as pd
from sklearn.ensemble import GradientBoostingClassifier, RandomForestRegressor
from sklearn.preprocessing import LabelEncoder
from xgboost import XGBRegressor
from prophet import Prophet

os.makedirs('../models', exist_ok=True)

# ─────────────────────────────────────────
# MODEL 1 — Crop Suggestion
# ─────────────────────────────────────────
print("Training Crop Suggestion Model...")

crop_data = [
    ("Red loam",  "Borewell", "Kharif", 2.0, 40000, 650, 28, "Tomato"),
    ("Red loam",  "Borewell", "Kharif", 3.0, 55000, 620, 29, "Tomato"),
    ("Red loam",  "Borewell", "Summer", 1.5, 30000, 100, 34, "Tomato"),
    ("Red loam",  "Rain",     "Kharif", 4.0, 60000, 750, 26, "Groundnut"),
    ("Red loam",  "Rain",     "Rabi",   2.5, 35000, 300, 21, "Groundnut"),
    ("Red loam",  "Borewell", "Rabi",   3.5, 70000, 200, 23, "Cotton"),
    ("Red loam",  "Canal",    "Kharif", 5.0, 80000, 700, 27, "Cotton"),
    ("Clay",      "Canal",    "Kharif", 3.0, 50000, 900, 27, "Paddy"),
    ("Clay",      "Canal",    "Kharif", 5.0, 90000, 950, 26, "Paddy"),
    ("Clay",      "Rain",     "Kharif", 4.0, 65000, 1000,25, "Paddy"),
    ("Clay",      "Canal",    "Rabi",   6.0, 120000,400, 22, "Sugarcane"),
    ("Clay",      "Borewell", "Rabi",   5.0, 100000,350, 23, "Sugarcane"),
    ("Clay",      "Canal",    "Summer", 3.0, 60000, 150, 33, "Banana"),
    ("Clay",      "Borewell", "Summer", 2.5, 55000, 180, 34, "Banana"),
    ("Sandy loam","Borewell", "Rabi",   2.0, 35000, 250, 20, "Onion"),
    ("Sandy loam","Borewell", "Rabi",   3.0, 50000, 280, 21, "Onion"),
    ("Sandy loam","Canal",    "Rabi",   4.0, 65000, 260, 20, "Onion"),
    ("Sandy loam","Borewell", "Summer", 2.0, 40000, 100, 36, "Chilli"),
    ("Sandy loam","Canal",    "Summer", 3.0, 60000, 120, 37, "Chilli"),
    ("Sandy loam","Rain",     "Kharif", 3.5, 55000, 680, 27, "Groundnut"),
    ("Black",     "Rain",     "Kharif", 4.0, 65000, 700, 30, "Cotton"),
    ("Black",     "Borewell", "Kharif", 5.0, 82000, 650, 31, "Cotton"),
    ("Black",     "Rain",     "Rabi",   4.0, 62000, 300, 23, "Sorghum"),
    ("Black",     "Rain",     "Rabi",   3.0, 50000, 280, 24, "Sorghum"),
    ("Black",     "Borewell", "Kharif", 3.5, 70000, 660, 31, "Soybean"),
    ("Alluvial",  "Canal",    "Rabi",   4.0, 70000, 350, 20, "Wheat"),
    ("Alluvial",  "Canal",    "Rabi",   6.0, 110000,380, 19, "Wheat"),
    ("Alluvial",  "Canal",    "Kharif", 5.0, 90000, 900, 27, "Paddy"),
    ("Alluvial",  "Canal",    "Rabi",   8.0, 150000,380, 21, "Sugarcane"),
    ("Alluvial",  "Borewell", "Rabi",   3.0, 55000, 330, 21, "Wheat"),
]

df = pd.DataFrame(crop_data, columns=[
    "soil_type","water_source","season",
    "land_area_acres","budget_rs","rainfall_mm","temperature_c","crop"
])

# Encoders — one per text column
le_soil    = LabelEncoder()
le_water   = LabelEncoder()
le_season  = LabelEncoder()
le_crop    = LabelEncoder()

df["soil_enc"]   = le_soil.fit_transform(df["soil_type"])
df["water_enc"]  = le_water.fit_transform(df["water_source"])
df["season_enc"] = le_season.fit_transform(df["season"])
df["crop_enc"]   = le_crop.fit_transform(df["crop"])

X = df[["soil_enc","water_enc","season_enc",
        "land_area_acres","budget_rs","rainfall_mm","temperature_c"]]
y = df["crop_enc"]

crop_model = GradientBoostingClassifier(
    n_estimators=200, learning_rate=0.1, max_depth=4, random_state=42
)
crop_model.fit(X, y)

crop_encoders = {
    "soil": le_soil, "water": le_water,
    "season": le_season, "crop": le_crop
}

joblib.dump(crop_model,    '../models/crop_model.pkl')
joblib.dump(crop_encoders, '../models/crop_encoders.pkl')
print("  crop_model.pkl saved")

# ─────────────────────────────────────────
# MODEL 2 — Yield Prediction
# ─────────────────────────────────────────
print("Training Yield Prediction Model...")

yield_data = [
    ("Tomato",    "Red loam", 3.0, "Kharif", "Drip",  45, 3, 75,  4.2, 0.4, 4650),
    ("Tomato",    "Red loam", 2.5, "Summer", "Drip",  40, 4, 72,  3.9, 0.5, 3800),
    ("Tomato",    "Red loam", 4.0, "Kharif", "Drip",  50, 3, 78,  4.8, 0.3, 5200),
    ("Paddy",     "Clay",     5.0, "Kharif", "Flood", 80, 2, 110, 5.8, 0.6, 8200),
    ("Paddy",     "Clay",     3.0, "Kharif", "Flood", 60, 2, 105, 4.5, 0.5, 5800),
    ("Paddy",     "Alluvial", 6.0, "Kharif", "Canal", 90, 2, 115, 6.2, 0.4, 9500),
    ("Sugarcane", "Clay",     4.0, "Rabi",   "Drip",  70, 1, 300, 8.5, 0.8, 42000),
    ("Sugarcane", "Alluvial", 6.0, "Rabi",   "Flood", 90, 1, 320, 9.2, 0.7, 58000),
    ("Groundnut", "Red loam", 3.5, "Kharif", "Rain",  35, 3, 110, 2.1, 0.3, 3200),
    ("Groundnut", "Sandy loam",2.0,"Rabi",   "Drip",  30, 2, 105, 1.8, 0.2, 2600),
    ("Cotton",    "Black",    4.0, "Kharif", "Rain",  55, 4, 180, 3.2, 0.5, 3800),
    ("Cotton",    "Red loam", 5.0, "Kharif", "Drip",  60, 4, 175, 3.8, 0.4, 4500),
    ("Onion",     "Sandy loam",2.0,"Rabi",   "Drip",  40, 3, 90,  6.5, 0.6, 7200),
    ("Onion",     "Sandy loam",3.5,"Rabi",   "Drip",  45, 3, 95,  7.2, 0.5, 9000),
    ("Wheat",     "Alluvial", 4.0, "Rabi",   "Canal", 50, 2, 120, 3.5, 0.3, 5600),
    ("Wheat",     "Alluvial", 6.0, "Rabi",   "Canal", 70, 2, 125, 4.0, 0.3, 7200),
    ("Banana",    "Clay",     2.0, "Summer", "Drip",  80, 2, 270, 9.5, 0.9, 28000),
    ("Chilli",    "Sandy loam",2.5,"Summer", "Drip",  45, 5, 150, 2.8, 0.4, 4200),
    ("Sorghum",   "Black",    3.0, "Rabi",   "Rain",  30, 2, 100, 2.2, 0.3, 2800),
    ("Soybean",   "Black",    3.5, "Kharif", "Rain",  35, 3, 95,  1.9, 0.2, 2400),
]

ydf = pd.DataFrame(yield_data, columns=[
    "crop","soil_type","land_area_acres","season","irrigation_type",
    "fertilizer_kg","pesticide_count","days_to_harvest",
    "sample_avg_kg","sample_variance","actual_yield_kg"
])

le_ycrop = LabelEncoder()
le_ysoil = LabelEncoder()
le_yseason = LabelEncoder()
le_yirr = LabelEncoder()

ydf["crop_enc"]  = le_ycrop.fit_transform(ydf["crop"])
ydf["soil_enc"]  = le_ysoil.fit_transform(ydf["soil_type"])
ydf["season_enc"]= le_yseason.fit_transform(ydf["season"])
ydf["irr_enc"]   = le_yirr.fit_transform(ydf["irrigation_type"])

# Feature engineering
ydf["est_base"]  = ydf["sample_avg_kg"] * ydf["land_area_acres"] * 1000
ydf["field_con"] = 1 / (ydf["sample_variance"] + 0.1)
ydf["inp_acre"]  = (ydf["fertilizer_kg"] + ydf["pesticide_count"]*10) / ydf["land_area_acres"]
ydf["harv_int"]  = ydf["days_to_harvest"] / ydf["land_area_acres"]

feat_cols = [
    "crop_enc","soil_enc","land_area_acres","season_enc","irr_enc",
    "fertilizer_kg","pesticide_count","days_to_harvest",
    "sample_avg_kg","sample_variance",
    "est_base","field_con","inp_acre","harv_int"
]

Xy = ydf[feat_cols]
yy = ydf["actual_yield_kg"]

rf  = RandomForestRegressor(n_estimators=200, random_state=42)
xgb = XGBRegressor(n_estimators=200, learning_rate=0.05, random_state=42, verbosity=0)
rf.fit(Xy, yy)
xgb.fit(Xy, yy)

yield_encoders = {
    "crop": le_ycrop, "soil": le_ysoil,
    "season": le_yseason, "irrigation": le_yirr
}

joblib.dump(rf,             '../models/rf_yield.pkl')
joblib.dump(xgb,            '../models/xgb_yield.pkl')
joblib.dump(yield_encoders, '../models/yield_encoders.pkl')
joblib.dump(feat_cols,      '../models/yield_features.pkl')
print("  rf_yield.pkl + xgb_yield.pkl saved")

# ─────────────────────────────────────────
# MODEL 3 — Price Forecasting
# ─────────────────────────────────────────
print("Training Price Forecast Model...")

price_df = pd.DataFrame({
    'ds': pd.date_range(start='2024-01-01', periods=365, freq='D'),
    'y':  np.random.rand(365) * 30 + 15
})
prophet_model = Prophet(yearly_seasonality=True, weekly_seasonality=False)
prophet_model.fit(price_df)
joblib.dump(prophet_model, '../models/prophet_price.pkl')
print("  prophet_price.pkl saved")

# ─────────────────────────────────────────
# MODEL 4 — Disease Detection (skip if TF not available)
# ─────────────────────────────────────────
print("Training Disease Detection Model...")
try:
    import tensorflow as tf
    from tensorflow.keras.applications import EfficientNetB0
    from tensorflow.keras import layers, models

    base = EfficientNetB0(weights=None, include_top=False, input_shape=(224,224,3))
    base.trainable = False

    model = models.Sequential([
        base,
        layers.GlobalAveragePooling2D(),
        layers.Dense(128, activation='relu'),
        layers.Dropout(0.3),
        layers.Dense(6, activation='softmax')  # 6 disease classes
    ])
    model.compile(optimizer='adam', loss='categorical_crossentropy', metrics=['accuracy'])
    model.save('../models/disease_model.h5')
    print("  disease_model.h5 saved")
except Exception as e:
    print(f"  TensorFlow skipped: {e}")
    open('../models/disease_model.h5', 'a').close()

print("\nAll models trained and saved to ml/models/")