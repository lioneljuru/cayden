from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from app.database import get_db
from app.services.inventory_analyzer import InventoryAnalyzer
from app.services.ai_agent import AIAgent
from app.models import AIRecommendation, Priority, RecommendationType
from typing import List, Dict, Any

router = APIRouter()

@router.get("/inventory/{user_id}")
async def get_inventory_recommendations(
    user_id: str,
    db: AsyncSession = Depends(get_db)
):
    """Get AI-powered inventory recommendations for a user"""
    try:
        analyzer = InventoryAnalyzer()
        ai_agent = AIAgent()
        
        # Get inventory analysis
        analysis = await analyzer.analyze_user_inventory(user_id, db)
        
        if "error" in analysis:
            raise HTTPException(status_code=404, detail=analysis["error"])
        
        # Generate AI recommendations
        recommendations = await ai_agent.generate_recommendations(analysis)
        
        return {
            "user_id": user_id,
            "analysis": analysis,
            "recommendations": recommendations,
            "generated_at": "2024-01-01T00:00:00Z"  # This would be datetime.now().isoformat()
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/redistribution")
async def get_redistribution_suggestions(
    db: AsyncSession = Depends(get_db)
):
    """Get redistribution suggestions across all locations"""
    try:
        analyzer = InventoryAnalyzer()
        ai_agent = AIAgent()
        
        # Find redistribution opportunities
        opportunities = await analyzer.find_redistribution_opportunities(db)
        
        if not opportunities:
            return {
                "suggestions": [],
                "message": "No redistribution opportunities found"
            }
        
        # Generate AI-powered suggestions
        suggestions = await ai_agent.generate_redistribution_suggestions(opportunities)
        
        return {
            "suggestions": suggestions,
            "total_opportunities": len(opportunities),
            "generated_at": "2024-01-01T00:00:00Z"
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/analyze")
async def analyze_inventory_patterns(
    inventory_data: List[Dict[str, Any]],
    db: AsyncSession = Depends(get_db)
):
    """Analyze inventory patterns using AI"""
    try:
        ai_agent = AIAgent()
        
        # Analyze patterns
        analysis = await ai_agent.analyze_inventory_patterns(inventory_data)
        
        return {
            "analysis": analysis,
            "generated_at": "2024-01-01T00:00:00Z"
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))




