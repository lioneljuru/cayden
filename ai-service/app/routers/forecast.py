from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from app.database import get_db
from app.services.demand_predictor import DemandPredictor
from app.models import DemandForecast, Trend
from typing import Dict, Any

router = APIRouter()

@router.get("/demand/{medicine_id}")
async def get_demand_forecast(
    medicine_id: str,
    days: int = Query(30, ge=1, le=90),
    db: AsyncSession = Depends(get_db)
):
    """Get demand forecast for a specific medicine"""
    try:
        predictor = DemandPredictor()
        
        # Get demand prediction
        forecast = await predictor.predict_demand(medicine_id, days, db)
        
        if "error" in forecast:
            raise HTTPException(status_code=404, detail=forecast["error"])
        
        return {
            "medicine_id": medicine_id,
            "forecast_days": days,
            "forecast": forecast,
            "generated_at": "2024-01-01T00:00:00Z"
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/insights/{medicine_id}")
async def get_demand_insights(
    medicine_id: str,
    db: AsyncSession = Depends(get_db)
):
    """Get comprehensive demand insights for a medicine"""
    try:
        predictor = DemandPredictor()
        
        # Get demand insights
        insights = await predictor.get_medicine_demand_insights(medicine_id, db)
        
        if "error" in insights:
            raise HTTPException(status_code=404, detail=insights["error"])
        
        return insights
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/trends")
async def get_demand_trends(
    category: str = Query(None, description="Filter by medicine category"),
    db: AsyncSession = Depends(get_db)
):
    """Get demand trends across medicines"""
    try:
        # This would implement trend analysis across multiple medicines
        # For now, return a placeholder response
        return {
            "trends": [
                {
                    "category": "antibiotic",
                    "trend": "increasing",
                    "change_percent": 15.5,
                    "confidence": 0.85
                },
                {
                    "category": "painkiller",
                    "trend": "stable",
                    "change_percent": 2.1,
                    "confidence": 0.92
                }
            ],
            "generated_at": "2024-01-01T00:00:00Z"
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))




