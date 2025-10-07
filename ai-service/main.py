from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
import os
from dotenv import load_dotenv

from app.database import init_db
from app.routers import recommendations, forecast, optimization, insights, alerts
from app.services.ai_agent import AIAgent
from app.services.inventory_analyzer import InventoryAnalyzer
from app.services.demand_predictor import DemandPredictor

load_dotenv()

# Global AI services
ai_agent = None
inventory_analyzer = None
demand_predictor = None

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    global ai_agent, inventory_analyzer, demand_predictor
    
    # Initialize database
    await init_db()
    
    # Initialize AI services
    ai_agent = AIAgent()
    inventory_analyzer = InventoryAnalyzer()
    demand_predictor = DemandPredictor()
    
    print("🚀 AI Service started successfully")
    
    yield
    
    # Shutdown
    print("🛑 AI Service shutting down")

app = FastAPI(
    title="Medical Supply Tracker AI Service",
    description="AI-powered optimization and analytics for medical supply management",
    version="1.0.0",
    lifespan=lifespan
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(recommendations.router, prefix="/recommendations", tags=["recommendations"])
app.include_router(forecast.router, prefix="/forecast", tags=["forecast"])
app.include_router(optimization.router, prefix="/optimization", tags=["optimization"])
app.include_router(insights.router, prefix="/insights", tags=["insights"])
app.include_router(alerts.router, prefix="/alerts", tags=["alerts"])

@app.get("/")
async def root():
    return {
        "message": "Medical Supply Tracker AI Service",
        "version": "1.0.0",
        "status": "running"
    }

@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "services": {
            "ai_agent": ai_agent is not None,
            "inventory_analyzer": inventory_analyzer is not None,
            "demand_predictor": demand_predictor is not None
        }
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)




