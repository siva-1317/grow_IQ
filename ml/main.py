from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import crop_routes, yield_routes, price_routes, disease_routes

app = FastAPI(title="AgriSystem ML API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(crop_routes.router)
app.include_router(yield_routes.router)
app.include_router(price_routes.router)
app.include_router(disease_routes.router)

@app.get("/health")
def health_check():
    return {"status": "ok", "message": "ML Service is running"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
