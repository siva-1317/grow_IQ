from fastapi import APIRouter, File, UploadFile
import random

router = APIRouter(prefix="/predict", tags=["disease"])

@router.post("/disease")
async def detect_disease(file: UploadFile = File(...)):
    # Dummy logic to simulate CNN
    diseases = [
        {"name": "Early Blight", "treatment": "Fungicide Spray XYZ", "severity": "Medium"},
        {"name": "Leaf Curl", "treatment": "Remove infected plants, spray neem oil", "severity": "High"},
        {"name": "Healthy", "treatment": "None needed", "severity": "Low"}
    ]
    result = random.choice(diseases)
    
    return {
        "success": True,
        "data": {
            "disease_name": result["name"],
            "confidence": round(random.uniform(75.0, 99.0), 2),
            "severity_level": result["severity"],
            "affected_area_estimate_percentage": round(random.uniform(5.0, 40.0), 2),
            "recommended_treatment": result["treatment"],
            "application_method": "Spray evenly early morning",
            "estimated_yield_loss_percentage": 10 if result["severity"] == "Low" else 30
        }
    }
