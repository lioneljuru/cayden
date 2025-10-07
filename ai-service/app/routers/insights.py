from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from app.database import get_db
from app.services.ai_agent import AIAgent
from app.services.demand_predictor import DemandPredictor
from typing import Dict, Any, Optional

router = APIRouter()

@router.get("/seasonal")
async def get_seasonal_insights(
    medicine_id: Optional[str] = Query(None, description="Specific medicine ID"),
    db: AsyncSession = Depends(get_db)
):
    """Get seasonal insights for medicines"""
    try:
        ai_agent = AIAgent()
        predictor = DemandPredictor()
        
        if medicine_id:
            # Get insights for specific medicine
            insights = await predictor.get_medicine_demand_insights(medicine_id, db)
            
            if "error" in insights:
                raise HTTPException(status_code=404, detail=insights["error"])
            
            # Analyze seasonal patterns
            if "prediction" in insights and "seasonal_pattern" in insights["prediction"]:
                seasonal_analysis = await ai_agent.analyze_seasonal_patterns(
                    medicine_id, 
                    insights["prediction"].get("historical_data", [])
                )
                
                return {
                    "medicine_id": medicine_id,
                    "seasonal_insights": seasonal_analysis,
                    "generated_at": "2024-01-01T00:00:00Z"
                }
            else:
                return {
                    "medicine_id": medicine_id,
                    "message": "Insufficient data for seasonal analysis",
                    "generated_at": "2024-01-01T00:00:00Z"
                }
        else:
            # Get general seasonal insights across all medicines
            return {
                "general_insights": [
                    {
                        "category": "antibiotics",
                        "peak_season": "winter",
                        "reason": "Higher incidence of respiratory infections",
                        "recommendation": "Increase stock by 20% during winter months"
                    },
                    {
                        "category": "painkillers",
                        "peak_season": "summer",
                        "reason": "Increased outdoor activities and injuries",
                        "recommendation": "Maintain higher stock levels during summer"
                    },
                    {
                        "category": "vitamins",
                        "peak_season": "spring",
                        "reason": "Spring health awareness campaigns",
                        "recommendation": "Promote vitamin supplements in spring"
                    }
                ],
                "generated_at": "2024-01-01T00:00:00Z"
            }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/market-trends")
async def get_market_trends(
    category: Optional[str] = Query(None, description="Medicine category filter"),
    db: AsyncSession = Depends(get_db)
):
    """Get market trends and insights"""
    try:
        # This would typically connect to external market data sources
        # For now, return simulated market insights
        
        market_insights = {
            "overall_trends": [
                {
                    "trend": "increasing",
                    "category": "telemedicine",
                    "impact": "Higher demand for prescription medicines",
                    "confidence": 0.85
                },
                {
                    "trend": "stable",
                    "category": "chronic_diseases",
                    "impact": "Consistent demand for maintenance medications",
                    "confidence": 0.92
                },
                {
                    "trend": "decreasing",
                    "category": "over_the_counter",
                    "impact": "Shift towards prescription alternatives",
                    "confidence": 0.78
                }
            ],
            "emerging_patterns": [
                {
                    "pattern": "seasonal_flu_preparation",
                    "description": "Earlier and longer flu seasons",
                    "recommendation": "Extend flu medication stock periods"
                },
                {
                    "pattern": "digital_health_adoption",
                    "description": "Increased use of health monitoring devices",
                    "recommendation": "Consider stocking related medications"
                }
            ],
            "risk_factors": [
                {
                    "factor": "supply_chain_disruption",
                    "severity": "medium",
                    "description": "Potential delays in international shipments",
                    "mitigation": "Maintain higher safety stock levels"
                },
                {
                    "factor": "regulatory_changes",
                    "severity": "low",
                    "description": "New prescription requirements for certain medicines",
                    "mitigation": "Stay updated with regulatory changes"
                }
            ],
            "generated_at": "2024-01-01T00:00:00Z"
        }
        
        if category:
            # Filter insights by category
            filtered_insights = {
                "category": category,
                "insights": [insight for insight in market_insights["overall_trends"] 
                           if insight.get("category") == category],
                "generated_at": "2024-01-01T00:00:00Z"
            }
            return filtered_insights
        
        return market_insights
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/performance/{user_id}")
async def get_performance_insights(
    user_id: str,
    period: str = Query("30d", description="Analysis period (7d, 30d, 90d)"),
    db: AsyncSession = Depends(get_db)
):
    """Get performance insights for a user"""
    try:
        # This would analyze user's performance metrics
        # For now, return simulated performance insights
        
        performance_insights = {
            "user_id": user_id,
            "period": period,
            "metrics": {
                "inventory_turnover": 4.2,
                "stockout_incidents": 3,
                "order_fulfillment_rate": 96.5,
                "average_order_processing_time": "2.3 hours",
                "customer_satisfaction": 4.7
            },
            "trends": [
                {
                    "metric": "inventory_turnover",
                    "trend": "improving",
                    "change": "+0.3",
                    "description": "Better inventory management"
                },
                {
                    "metric": "stockout_incidents",
                    "trend": "decreasing",
                    "change": "-2",
                    "description": "Improved demand forecasting"
                }
            ],
            "recommendations": [
                {
                    "priority": "high",
                    "title": "Optimize Reorder Points",
                    "description": "Current reorder points may be too conservative",
                    "expected_impact": "Reduce stockouts by 15%"
                },
                {
                    "priority": "medium",
                    "title": "Improve Demand Forecasting",
                    "description": "Consider seasonal patterns in ordering",
                    "expected_impact": "Better inventory planning"
                }
            ],
            "generated_at": "2024-01-01T00:00:00Z"
        }
        
        return performance_insights
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))




