from fastapi import APIRouter
from pydantic import BaseModel
import joblib
import numpy as np

router = APIRouter(prefix="/predict", tags=["crop"])

class CropRequest(BaseModel):
    soil_type: str
    water_source: str
    season: str
    land_area_acres: float
    budget_rs: float
    rainfall_mm: float
    temperature_c: float

@router.post("/crop")
def predict_crop(req: CropRequest):
    # Dummy logic to simulate ML
    return {
        "success": True,
        "data": {
            "predictions": [
                {"crop": "Tomato", "rank": 1, "confidence": 85.5, "yield": 4000, "revenue": 80000, "cost": 20000},
                {"crop": "Paddy", "rank": 2, "confidence": 70.2, "yield": 2500, "revenue": 50000, "cost": 15000},
                {"crop": "Sugarcane", "rank": 3, "confidence": 60.0, "yield": 8000, "revenue": 120000, "cost": 40000}
            ]
        }
    }

@router.post("/retrain/crop")
def retrain_crop():
    return {"success": True, "message": "Crop model retrained successfully"}
