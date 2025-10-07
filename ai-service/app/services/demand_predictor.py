from typing import List, Dict, Any, Optional
from datetime import datetime, timedelta
import asyncio
import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.preprocessing import PolynomialFeatures
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import text
from app.models import DemandForecast, Trend

class DemandPredictor:
    def __init__(self):
        self.model_cache = {}
        self.cache_ttl = 3600  # 1 hour
    
    async def predict_demand(self, medicine_id: str, days: int = 30, db: AsyncSession = None) -> Dict[str, Any]:
        """Predict demand for a specific medicine"""
        try:
            # Get historical transaction data
            if db:
                query = text("""
                    SELECT 
                        DATE(created_at) as date,
                        SUM(quantity) as daily_demand,
                        COUNT(*) as transaction_count
                    FROM transactions
                    WHERE medicine_id = :medicine_id 
                    AND type IN ('stock_out', 'prescription_filled', 'order_placed')
                    AND created_at >= NOW() - INTERVAL '90 days'
                    GROUP BY DATE(created_at)
                    ORDER BY date
                """)
                
                result = await db.execute(query, {"medicine_id": medicine_id})
                historical_data = result.fetchall()
                
                if not historical_data:
                    return {"error": "Insufficient historical data"}
                
                # Convert to list of dicts
                data = [dict(row._mapping) for row in historical_data]
                
                # Prepare data for prediction
                dates = [datetime.fromisoformat(str(d['date'])) for d in data]
                demands = [d['daily_demand'] for d in data]
                
                # Generate forecast
                forecast = await self._generate_forecast(dates, demands, days)
                
                # Analyze trend
                trend = self._analyze_trend(demands)
                
                # Detect seasonal patterns
                seasonal_pattern = await self._detect_seasonal_pattern(dates, demands)
                
                return {
                    "medicine_id": medicine_id,
                    "forecast": forecast,
                    "trend": trend,
                    "seasonal_pattern": seasonal_pattern,
                    "confidence": self._calculate_confidence(demands),
                    "recommendations": self._generate_recommendations(forecast, trend, seasonal_pattern)
                }
            
            return {"error": "Database connection required"}
            
        except Exception as e:
            print(f"Error predicting demand: {e}")
            return {"error": str(e)}
    
    async def _generate_forecast(self, dates: List[datetime], demands: List[float], days: int) -> List[Dict[str, Any]]:
        """Generate demand forecast using machine learning"""
        try:
            # Prepare features (days since start)
            start_date = min(dates)
            X = np.array([(d - start_date).days for d in dates]).reshape(-1, 1)
            y = np.array(demands)
            
            # Use polynomial regression for better curve fitting
            poly_features = PolynomialFeatures(degree=2)
            X_poly = poly_features.fit_transform(X)
            
            model = LinearRegression()
            model.fit(X_poly, y)
            
            # Generate forecast
            forecast = []
            last_date = max(dates)
            
            for i in range(1, days + 1):
                future_date = last_date + timedelta(days=i)
                future_days = (future_date - start_date).days
                
                # Predict demand
                future_X = poly_features.transform([[future_days]])
                predicted_demand = model.predict(future_X)[0]
                
                # Add some noise for realism
                noise = np.random.normal(0, np.std(y) * 0.1)
                predicted_demand = max(0, predicted_demand + noise)
                
                forecast.append({
                    "date": future_date.isoformat(),
                    "predicted_demand": round(predicted_demand, 2),
                    "confidence": max(0.5, 1.0 - (i * 0.01))  # Decreasing confidence over time
                })
            
            return forecast
            
        except Exception as e:
            print(f"Error generating forecast: {e}")
            return []
    
    def _analyze_trend(self, demands: List[float]) -> str:
        """Analyze demand trend"""
        if len(demands) < 7:
            return Trend.STABLE
        
        # Calculate moving averages
        recent_avg = np.mean(demands[-7:])  # Last 7 days
        older_avg = np.mean(demands[-14:-7]) if len(demands) >= 14 else np.mean(demands[:-7])
        
        change_percent = ((recent_avg - older_avg) / older_avg) * 100 if older_avg > 0 else 0
        
        if change_percent > 10:
            return Trend.INCREASING
        elif change_percent < -10:
            return Trend.DECREASING
        else:
            return Trend.STABLE
    
    async def _detect_seasonal_pattern(self, dates: List[datetime], demands: List[float]) -> Optional[str]:
        """Detect seasonal patterns in demand"""
        try:
            if len(demands) < 30:  # Need at least a month of data
                return None
            
            # Group by month
            monthly_demands = {}
            for date, demand in zip(dates, demands):
                month = date.month
                if month not in monthly_demands:
                    monthly_demands[month] = []
                monthly_demands[month].append(demand)
            
            # Calculate average demand per month
            monthly_avg = {month: np.mean(demands) for month, demands in monthly_demands.items()}
            
            # Find peak and low months
            peak_month = max(monthly_avg, key=monthly_avg.get)
            low_month = min(monthly_avg, key=monthly_avg.get)
            
            # Check for significant seasonal variation
            peak_demand = monthly_avg[peak_month]
            low_demand = monthly_avg[low_month]
            
            if peak_demand > low_demand * 1.5:  # 50% higher peak
                month_names = [
                    "January", "February", "March", "April", "May", "June",
                    "July", "August", "September", "October", "November", "December"
                ]
                return f"Peak in {month_names[peak_month-1]}, low in {month_names[low_month-1]}"
            
            return None
            
        except Exception as e:
            print(f"Error detecting seasonal pattern: {e}")
            return None
    
    def _calculate_confidence(self, demands: List[float]) -> float:
        """Calculate confidence in the prediction"""
        if len(demands) < 7:
            return 0.3
        
        # Calculate coefficient of variation (lower is more consistent)
        cv = np.std(demands) / np.mean(demands) if np.mean(demands) > 0 else 1
        
        # More data points = higher confidence
        data_factor = min(1.0, len(demands) / 30)
        
        # Lower variation = higher confidence
        consistency_factor = max(0.1, 1.0 - cv)
        
        return round(data_factor * consistency_factor, 2)
    
    def _generate_recommendations(self, forecast: List[Dict[str, Any]], trend: str, seasonal_pattern: Optional[str]) -> List[str]:
        """Generate recommendations based on forecast analysis"""
        recommendations = []
        
        # Analyze forecast
        avg_demand = np.mean([f["predicted_demand"] for f in forecast])
        max_demand = max([f["predicted_demand"] for f in forecast])
        min_demand = min([f["predicted_demand"] for f in forecast])
        
        # Trend-based recommendations
        if trend == Trend.INCREASING:
            recommendations.append("Demand is increasing - consider increasing stock levels")
        elif trend == Trend.DECREASING:
            recommendations.append("Demand is decreasing - consider reducing stock levels")
        
        # Seasonal recommendations
        if seasonal_pattern:
            recommendations.append(f"Seasonal pattern detected: {seasonal_pattern}")
            recommendations.append("Plan inventory based on seasonal variations")
        
        # Demand variability recommendations
        if max_demand > avg_demand * 1.5:
            recommendations.append("High demand variability - maintain safety stock")
        
        # General recommendations
        if avg_demand > 10:
            recommendations.append("High demand medicine - ensure adequate supply chain")
        elif avg_demand < 1:
            recommendations.append("Low demand medicine - consider minimum order quantities")
        
        return recommendations
    
    async def get_medicine_demand_insights(self, medicine_id: str, db: AsyncSession) -> Dict[str, Any]:
        """Get comprehensive demand insights for a medicine"""
        try:
            # Get medicine details
            medicine_query = text("""
                SELECT name, generic_name, category, prescription_required
                FROM medicines
                WHERE id = :medicine_id
            """)
            
            result = await db.execute(medicine_query, {"medicine_id": medicine_id})
            medicine = result.fetchone()
            
            if not medicine:
                return {"error": "Medicine not found"}
            
            # Get demand prediction
            prediction = await self.predict_demand(medicine_id, 30, db)
            
            if "error" in prediction:
                return prediction
            
            return {
                "medicine": dict(medicine._mapping),
                "prediction": prediction,
                "generated_at": datetime.now().isoformat()
            }
            
        except Exception as e:
            print(f"Error getting demand insights: {e}")
            return {"error": str(e)}




