from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from app.database import get_db
from app.services.inventory_analyzer import InventoryAnalyzer
from app.models import Alert, Priority
from typing import List, Dict, Any
from datetime import datetime

router = APIRouter()

@router.get("/{user_id}")
async def get_alerts(
    user_id: str,
    db: AsyncSession = Depends(get_db)
):
    """Get alerts for a specific user"""
    try:
        analyzer = InventoryAnalyzer()
        
        # Get inventory analysis
        analysis = await analyzer.analyze_user_inventory(user_id, db)
        
        if "error" in analysis:
            raise HTTPException(status_code=404, detail=analysis["error"])
        
        # Generate alerts based on analysis
        alerts = []
        
        # Low stock alerts
        for item in analysis.get("inventory_data", []):
            if item.get("current_stock", 0) <= item.get("reorder_point", 0):
                priority = Priority.CRITICAL if item.get("current_stock", 0) == 0 else Priority.HIGH
                
                alerts.append({
                    "id": f"low_stock_{item.get('medicine_id')}",
                    "type": "low_stock",
                    "priority": priority,
                    "title": f"Low Stock: {item.get('medicine_name')}",
                    "message": f"Current stock ({item.get('current_stock')}) is at or below reorder point ({item.get('reorder_point')})",
                    "medicine_id": item.get("medicine_id"),
                    "user_id": user_id,
                    "created_at": datetime.now().isoformat(),
                    "is_read": False
                })
        
        # Expiring items alerts
        for item in analysis.get("inventory_data", []):
            if item.get("expiration_date"):
                exp_date = item.get("expiration_date")
                if isinstance(exp_date, str):
                    exp_date = datetime.fromisoformat(exp_date.replace('Z', '+00:00'))
                
                days_to_expiry = (exp_date - datetime.now()).days
                if days_to_expiry <= 30 and days_to_expiry > 0:
                    alerts.append({
                        "id": f"expiring_{item.get('medicine_id')}",
                        "type": "expiring",
                        "priority": Priority.MEDIUM,
                        "title": f"Expiring Soon: {item.get('medicine_name')}",
                        "message": f"Medicine expires in {days_to_expiry} days",
                        "medicine_id": item.get("medicine_id"),
                        "user_id": user_id,
                        "created_at": datetime.now().isoformat(),
                        "is_read": False
                    })
        
        # System alerts
        if analysis.get("out_of_stock_items", 0) > 0:
            alerts.append({
                "id": "system_out_of_stock",
                "type": "system",
                "priority": Priority.CRITICAL,
                "title": "Multiple Out of Stock Items",
                "message": f"You have {analysis.get('out_of_stock_items')} items out of stock",
                "user_id": user_id,
                "created_at": datetime.now().isoformat(),
                "is_read": False
            })
        
        if analysis.get("expiring_items", 0) > 5:
            alerts.append({
                "id": "system_expiring",
                "type": "system",
                "priority": Priority.MEDIUM,
                "title": "Multiple Expiring Items",
                "message": f"You have {analysis.get('expiring_items')} items expiring within 30 days",
                "user_id": user_id,
                "created_at": datetime.now().isoformat(),
                "is_read": False
            })
        
        return {
            "user_id": user_id,
            "alerts": alerts,
            "total_alerts": len(alerts),
            "unread_count": len([a for a in alerts if not a.get("is_read", False)]),
            "generated_at": datetime.now().isoformat()
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/{user_id}/mark-read")
async def mark_alert_read(
    user_id: str,
    alert_id: str,
    db: AsyncSession = Depends(get_db)
):
    """Mark a specific alert as read"""
    try:
        # In a real implementation, this would update the database
        # For now, return a success response
        
        return {
            "message": "Alert marked as read",
            "alert_id": alert_id,
            "user_id": user_id,
            "updated_at": datetime.now().isoformat()
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/{user_id}/mark-all-read")
async def mark_all_alerts_read(
    user_id: str,
    db: AsyncSession = Depends(get_db)
):
    """Mark all alerts for a user as read"""
    try:
        # In a real implementation, this would update the database
        # For now, return a success response
        
        return {
            "message": "All alerts marked as read",
            "user_id": user_id,
            "updated_at": datetime.now().isoformat()
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/{user_id}/summary")
async def get_alert_summary(
    user_id: str,
    db: AsyncSession = Depends(get_db)
):
    """Get alert summary for a user"""
    try:
        # Get current alerts
        alerts_response = await get_alerts(user_id, db)
        alerts = alerts_response.get("alerts", [])
        
        # Categorize alerts
        alert_summary = {
            "user_id": user_id,
            "total_alerts": len(alerts),
            "unread_count": len([a for a in alerts if not a.get("is_read", False)]),
            "by_priority": {
                "critical": len([a for a in alerts if a.get("priority") == Priority.CRITICAL]),
                "high": len([a for a in alerts if a.get("priority") == Priority.HIGH]),
                "medium": len([a for a in alerts if a.get("priority") == Priority.MEDIUM]),
                "low": len([a for a in alerts if a.get("priority") == Priority.LOW])
            },
            "by_type": {
                "low_stock": len([a for a in alerts if a.get("type") == "low_stock"]),
                "expiring": len([a for a in alerts if a.get("type") == "expiring"]),
                "system": len([a for a in alerts if a.get("type") == "system"])
            },
            "generated_at": datetime.now().isoformat()
        }
        
        return alert_summary
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))




