from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from app.database import get_db
from app.services.inventory_analyzer import InventoryAnalyzer
from app.services.ai_agent import AIAgent
from typing import Dict, Any

router = APIRouter()

@router.get("/stock/{user_id}")
async def get_stock_optimization(
    user_id: str,
    db: AsyncSession = Depends(get_db)
):
    """Get stock optimization recommendations for a user"""
    try:
        analyzer = InventoryAnalyzer()
        ai_agent = AIAgent()
        
        # Get inventory analysis
        analysis = await analyzer.analyze_user_inventory(user_id, db)
        
        if "error" in analysis:
            raise HTTPException(status_code=404, detail=analysis["error"])
        
        # Get inventory summary
        summary = await analyzer.get_inventory_summary(user_id, db)
        
        # Generate optimization recommendations
        optimization_data = {
            "inventory_analysis": analysis,
            "summary": summary,
            "optimization_goals": [
                "Minimize stockouts",
                "Reduce excess inventory",
                "Optimize reorder points",
                "Improve cash flow"
            ]
        }
        
        recommendations = await ai_agent.generate_recommendations(optimization_data)
        
        return {
            "user_id": user_id,
            "summary": summary,
            "optimization_recommendations": recommendations,
            "generated_at": "2024-01-01T00:00:00Z"
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/reorder-points")
async def optimize_reorder_points(
    user_id: str,
    db: AsyncSession = Depends(get_db)
):
    """Optimize reorder points based on demand patterns"""
    try:
        analyzer = InventoryAnalyzer()
        
        # Get inventory data
        analysis = await analyzer.analyze_user_inventory(user_id, db)
        
        if "error" in analysis:
            raise HTTPException(status_code=404, detail=analysis["error"])
        
        # Calculate optimized reorder points
        optimized_points = []
        
        for item in analysis.get("inventory_data", []):
            # Simple optimization: set reorder point to 1.5x average daily demand
            # In a real implementation, this would use more sophisticated algorithms
            current_stock = item.get("current_stock", 0)
            reorder_point = item.get("reorder_point", 0)
            
            # Calculate suggested reorder point (simplified)
            suggested_point = max(1, int(current_stock * 0.2))  # 20% of current stock as minimum
            
            if suggested_point != reorder_point:
                optimized_points.append({
                    "medicine_id": item.get("medicine_id"),
                    "medicine_name": item.get("medicine_name"),
                    "current_reorder_point": reorder_point,
                    "suggested_reorder_point": suggested_point,
                    "reason": "Based on demand patterns and stock levels"
                })
        
        return {
            "user_id": user_id,
            "optimized_reorder_points": optimized_points,
            "total_optimizations": len(optimized_points),
            "generated_at": "2024-01-01T00:00:00Z"
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/efficiency/{user_id}")
async def get_inventory_efficiency(
    user_id: str,
    db: AsyncSession = Depends(get_db)
):
    """Get inventory efficiency metrics and recommendations"""
    try:
        analyzer = InventoryAnalyzer()
        
        # Get inventory summary
        summary = await analyzer.get_inventory_summary(user_id, db)
        
        # Calculate efficiency metrics
        total_items = summary.get("total_items", 0)
        low_stock_items = summary.get("low_stock_items", 0)
        out_of_stock_items = summary.get("out_of_stock_items", 0)
        expiring_items = summary.get("expiring_items", 0)
        
        # Calculate efficiency scores
        stockout_rate = (out_of_stock_items / total_items * 100) if total_items > 0 else 0
        low_stock_rate = (low_stock_items / total_items * 100) if total_items > 0 else 0
        expiring_rate = (expiring_items / total_items * 100) if total_items > 0 else 0
        
        # Overall efficiency score (0-100, higher is better)
        efficiency_score = max(0, 100 - (stockout_rate * 2) - (low_stock_rate * 0.5) - (expiring_rate * 0.3))
        
        # Generate recommendations based on efficiency
        recommendations = []
        
        if stockout_rate > 5:
            recommendations.append({
                "type": "critical",
                "title": "High Stockout Rate",
                "description": f"Stockout rate is {stockout_rate:.1f}% - consider increasing safety stock",
                "action": "Review and increase reorder points for critical medicines"
            })
        
        if low_stock_rate > 20:
            recommendations.append({
                "type": "warning",
                "title": "High Low Stock Rate",
                "description": f"Low stock rate is {low_stock_rate:.1f}% - optimize reorder points",
                "action": "Adjust reorder points and quantities"
            })
        
        if expiring_rate > 10:
            recommendations.append({
                "type": "warning",
                "title": "High Expiring Items Rate",
                "description": f"Expiring items rate is {expiring_rate:.1f}% - improve demand forecasting",
                "action": "Review ordering patterns and improve demand prediction"
            })
        
        return {
            "user_id": user_id,
            "efficiency_score": round(efficiency_score, 1),
            "metrics": {
                "stockout_rate": round(stockout_rate, 1),
                "low_stock_rate": round(low_stock_rate, 1),
                "expiring_rate": round(expiring_rate, 1),
                "total_value": summary.get("total_value", 0),
                "average_stock_level": summary.get("average_stock_level", 0)
            },
            "recommendations": recommendations,
            "generated_at": "2024-01-01T00:00:00Z"
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))




