from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(prefix="/predict", tags=["yield"])

class YieldRequest(BaseModel):
    crop: str
    soil_type: str
    land_area_acres: float
    season: str
    irrigation_type: str
    fertilizer_kg: float
    pesticide_count: int
    days_to_harvest: int
    sample_avg_kg: float
    sample_variance: float

@router.post("/yield")
def predict_yield(req: YieldRequest):
    # Dummy logic
    expected = req.sample_avg_kg * req.land_area_acres * 10 # very dummy formula
    return {
        "success": True,
        "data": {
            "predicted_yield_kg": expected,
            "range_low_kg": expected * 0.9,
            "range_high_kg": expected * 1.1
        }
    }

@router.post("/retrain/yield")
def retrain_yield():
    return {"success": True, "message": "Yield model retrained successfully"}
