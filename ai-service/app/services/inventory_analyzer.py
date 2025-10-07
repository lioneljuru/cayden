from typing import List, Dict, Any, Optional
from datetime import datetime, timedelta
import asyncio
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import text
from app.models import Inventory, Medicine, User, AIRecommendation, Priority, RecommendationType

class InventoryAnalyzer:
    def __init__(self):
        self.analysis_cache = {}
        self.cache_ttl = 300  # 5 minutes
    
    async def analyze_user_inventory(self, user_id: str, db: AsyncSession) -> Dict[str, Any]:
        """Analyze inventory for a specific user"""
        try:
            # Get inventory data
            query = text("""
                SELECT 
                    i.*,
                    m.name as medicine_name,
                    m.generic_name,
                    m.category,
                    m.prescription_required,
                    u.business_name,
                    u.city,
                    u.state
                FROM inventories i
                JOIN medicines m ON i.medicine_id = m.id
                JOIN users u ON i.user_id = u.id
                WHERE i.user_id = :user_id AND i.is_active = true
            """)
            
            result = await db.execute(query, {"user_id": user_id})
            inventory_data = result.fetchall()
            
            if not inventory_data:
                return {"error": "No inventory data found"}
            
            # Convert to list of dicts
            inventory_list = [dict(row._mapping) for row in inventory_data]
            
            # Perform analysis
            analysis = {
                "user_id": user_id,
                "total_items": len(inventory_list),
                "low_stock_items": 0,
                "out_of_stock_items": 0,
                "expiring_items": 0,
                "total_value": 0,
                "categories": {},
                "recommendations": []
            }
            
            for item in inventory_list:
                # Count low stock and out of stock
                if item["current_stock"] <= 0:
                    analysis["out_of_stock_items"] += 1
                elif item["current_stock"] <= item["reorder_point"]:
                    analysis["low_stock_items"] += 1
                
                # Count expiring items (within 30 days)
                if item["expiration_date"]:
                    exp_date = item["expiration_date"]
                    if isinstance(exp_date, str):
                        exp_date = datetime.fromisoformat(exp_date.replace('Z', '+00:00'))
                    
                    if exp_date <= datetime.now() + timedelta(days=30):
                        analysis["expiring_items"] += 1
                
                # Calculate total value
                if item["unit_price"] and item["current_stock"]:
                    analysis["total_value"] += item["unit_price"] * item["current_stock"]
                
                # Categorize by medicine category
                category = item["category"]
                if category not in analysis["categories"]:
                    analysis["categories"][category] = 0
                analysis["categories"][category] += 1
            
            # Generate recommendations
            analysis["recommendations"] = await self._generate_inventory_recommendations(inventory_list)
            
            return analysis
            
        except Exception as e:
            print(f"Error analyzing inventory: {e}")
            return {"error": str(e)}
    
    async def _generate_inventory_recommendations(self, inventory_data: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """Generate recommendations based on inventory analysis"""
        recommendations = []
        
        for item in inventory_data:
            # Low stock recommendation
            if item["current_stock"] <= item["reorder_point"] and item["current_stock"] > 0:
                recommendations.append({
                    "type": RecommendationType.RESTOCK,
                    "priority": Priority.HIGH if item["current_stock"] == 0 else Priority.MEDIUM,
                    "title": f"Low Stock Alert: {item['medicine_name']}",
                    "description": f"Current stock ({item['current_stock']}) is at or below reorder point ({item['reorder_point']})",
                    "medicine_id": item["medicine_id"],
                    "suggested_action": f"Order {item['reorder_quantity']} units",
                    "estimated_impact": "Prevent stockout and maintain service level",
                    "confidence": 0.9
                })
            
            # Out of stock recommendation
            elif item["current_stock"] <= 0:
                recommendations.append({
                    "type": RecommendationType.ALERT,
                    "priority": Priority.CRITICAL,
                    "title": f"Out of Stock: {item['medicine_name']}",
                    "description": f"Medicine is completely out of stock",
                    "medicine_id": item["medicine_id"],
                    "suggested_action": f"Emergency order of {item['reorder_quantity']} units",
                    "estimated_impact": "Immediate restock required to avoid service disruption",
                    "confidence": 1.0
                })
            
            # Expiring items recommendation
            if item["expiration_date"]:
                exp_date = item["expiration_date"]
                if isinstance(exp_date, str):
                    exp_date = datetime.fromisoformat(exp_date.replace('Z', '+00:00'))
                
                days_to_expiry = (exp_date - datetime.now()).days
                if days_to_expiry <= 30 and days_to_expiry > 0:
                    recommendations.append({
                        "type": RecommendationType.OPTIMIZE,
                        "priority": Priority.MEDIUM,
                        "title": f"Expiring Soon: {item['medicine_name']}",
                        "description": f"Medicine expires in {days_to_expiry} days",
                        "medicine_id": item["medicine_id"],
                        "suggested_action": "Consider discounting or redistributing to high-demand locations",
                        "estimated_impact": "Prevent waste and optimize inventory turnover",
                        "confidence": 0.8
                    })
        
        return recommendations
    
    async def get_inventory_summary(self, user_id: str, db: AsyncSession) -> Dict[str, Any]:
        """Get summary statistics for user inventory"""
        try:
            query = text("""
                SELECT 
                    COUNT(*) as total_items,
                    COUNT(CASE WHEN current_stock <= reorder_point THEN 1 END) as low_stock_items,
                    COUNT(CASE WHEN current_stock = 0 THEN 1 END) as out_of_stock_items,
                    COUNT(CASE WHEN expiration_date <= NOW() + INTERVAL '30 days' THEN 1 END) as expiring_items,
                    COALESCE(SUM(unit_price * current_stock), 0) as total_value,
                    COALESCE(AVG(current_stock), 0) as average_stock_level
                FROM inventories
                WHERE user_id = :user_id AND is_active = true
            """)
            
            result = await db.execute(query, {"user_id": user_id})
            summary = result.fetchone()
            
            return dict(summary._mapping) if summary else {}
            
        except Exception as e:
            print(f"Error getting inventory summary: {e}")
            return {}
    
    async def find_redistribution_opportunities(self, db: AsyncSession) -> List[Dict[str, Any]]:
        """Find opportunities for inventory redistribution"""
        try:
            # Find locations with excess stock and locations with low stock for the same medicine
            query = text("""
                WITH stock_analysis AS (
                    SELECT 
                        i.medicine_id,
                        i.user_id,
                        i.current_stock,
                        i.reorder_point,
                        i.maximum_stock,
                        m.name as medicine_name,
                        u.business_name,
                        u.city,
                        u.state,
                        u.latitude,
                        u.longitude
                    FROM inventories i
                    JOIN medicines m ON i.medicine_id = m.id
                    JOIN users u ON i.user_id = u.id
                    WHERE i.is_active = true
                ),
                excess_stock AS (
                    SELECT * FROM stock_analysis
                    WHERE current_stock > maximum_stock * 0.8
                ),
                low_stock AS (
                    SELECT * FROM stock_analysis
                    WHERE current_stock <= reorder_point
                )
                SELECT 
                    e.medicine_id,
                    e.medicine_name,
                    e.user_id as from_user_id,
                    e.business_name as from_business,
                    e.city as from_city,
                    l.user_id as to_user_id,
                    l.business_name as to_business,
                    l.city as to_city,
                    LEAST(e.current_stock - e.reorder_point, l.reorder_point - l.current_stock) as suggested_quantity,
                    ST_Distance(
                        ST_Point(e.longitude, e.latitude)::geography,
                        ST_Point(l.longitude, l.latitude)::geography
                    ) / 1000 as distance_km
                FROM excess_stock e
                JOIN low_stock l ON e.medicine_id = l.medicine_id
                WHERE e.user_id != l.user_id
                ORDER BY distance_km ASC, suggested_quantity DESC
                LIMIT 20
            """)
            
            result = await db.execute(query)
            opportunities = result.fetchall()
            
            return [dict(row._mapping) for row in opportunities]
            
        except Exception as e:
            print(f"Error finding redistribution opportunities: {e}")
            return []




