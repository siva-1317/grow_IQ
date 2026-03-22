from fastapi import APIRouter
from pydantic import BaseModel
import pandas as pd
from datetime import datetime, timedelta

router = APIRouter(prefix="/predict", tags=["price"])

class PriceRequest(BaseModel):
    crop: str
    district: str

@router.post("/price")
def predict_price(req: PriceRequest):
    # Dummy logic to simulate returning Prophet forecast
    base_price = 30.0
    if req.crop.lower() == 'tomato':
        base_price = 25.0
    elif req.crop.lower() == 'paddy':
        base_price = 22.0
        
    forecast = []
    today = datetime.now()
    for i in range(30):
        date = today + timedelta(days=i)
        yhat = base_price + (pd.np.sin(i / 5.0) * 5.0) if hasattr(pd, 'np') else base_price + (i * 0.5)
        forecast.append({
            "ds": date.strftime("%Y-%m-%d"),
            "yhat": round(yhat, 2),
            "yhat_lower": round(yhat * 0.9, 2),
            "yhat_upper": round(yhat * 1.1, 2)
        })
        
    return {
        "success": True,
        "data": {
            "crop": req.crop,
            "district": req.district,
            "forecast": forecast
        }
    }
