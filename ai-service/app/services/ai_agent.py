import openai
import os
from typing import List, Dict, Any
import asyncio
from datetime import datetime, timedelta
import json

class AIAgent:
    def __init__(self):
        self.client = openai.OpenAI(api_key=os.getenv("OPENAI_API_KEY"))
        self.model = "gpt-4"
    
    async def analyze_inventory_patterns(self, inventory_data: List[Dict[str, Any]]) -> Dict[str, Any]:
        """Analyze inventory patterns using AI"""
        try:
            prompt = f"""
            Analyze the following medical inventory data and provide insights:
            
            {json.dumps(inventory_data, indent=2)}
            
            Please provide:
            1. Key patterns and trends
            2. Potential issues or risks
            3. Optimization opportunities
            4. Recommendations for improvement
            
            Format as JSON with clear, actionable insights.
            """
            
            response = await asyncio.to_thread(
                self.client.chat.completions.create,
                model=self.model,
                messages=[{"role": "user", "content": prompt}],
                temperature=0.3
            )
            
            return json.loads(response.choices[0].message.content)
        except Exception as e:
            print(f"Error in AI analysis: {e}")
            return {"error": str(e)}
    
    async def generate_recommendations(self, context: Dict[str, Any]) -> List[Dict[str, Any]]:
        """Generate AI-powered recommendations"""
        try:
            prompt = f"""
            Based on the following medical supply context, generate specific recommendations:
            
            {json.dumps(context, indent=2)}
            
            Provide recommendations for:
            1. Stock optimization
            2. Demand forecasting
            3. Redistribution opportunities
            4. Risk mitigation
            
            Each recommendation should include:
            - Type (restock, redistribute, optimize, alert)
            - Priority (low, medium, high, critical)
            - Title and description
            - Suggested action
            - Estimated impact
            - Confidence score (0-1)
            
            Format as JSON array of recommendation objects.
            """
            
            response = await asyncio.to_thread(
                self.client.chat.completions.create,
                model=self.model,
                messages=[{"role": "user", "content": prompt}],
                temperature=0.4
            )
            
            return json.loads(response.choices[0].message.content)
        except Exception as e:
            print(f"Error generating recommendations: {e}")
            return []
    
    async def predict_demand(self, medicine_data: Dict[str, Any], historical_data: List[Dict[str, Any]]) -> Dict[str, Any]:
        """Predict demand using AI analysis"""
        try:
            prompt = f"""
            Predict demand for the following medicine based on historical data:
            
            Medicine: {json.dumps(medicine_data, indent=2)}
            Historical Data: {json.dumps(historical_data, indent=2)}
            
            Provide:
            1. 30-day demand forecast
            2. Trend analysis (increasing/decreasing/stable)
            3. Seasonal patterns
            4. Confidence levels
            5. Risk factors
            6. Recommendations
            
            Format as JSON with detailed forecast data.
            """
            
            response = await asyncio.to_thread(
                self.client.chat.completions.create,
                model=self.model,
                messages=[{"role": "user", "content": prompt}],
                temperature=0.2
            )
            
            return json.loads(response.choices[0].message.content)
        except Exception as e:
            print(f"Error predicting demand: {e}")
            return {"error": str(e)}
    
    async def analyze_seasonal_patterns(self, medicine_id: str, historical_data: List[Dict[str, Any]]) -> Dict[str, Any]:
        """Analyze seasonal patterns for a medicine"""
        try:
            prompt = f"""
            Analyze seasonal patterns for medicine ID {medicine_id} based on historical data:
            
            {json.dumps(historical_data, indent=2)}
            
            Identify:
            1. Peak and low demand months
            2. Seasonal trends and patterns
            3. External factors (flu season, holidays, etc.)
            4. Recommendations for seasonal planning
            5. Confidence in the analysis
            
            Format as JSON with seasonal insights.
            """
            
            response = await asyncio.to_thread(
                self.client.chat.completions.create,
                model=self.model,
                messages=[{"role": "user", "content": prompt}],
                temperature=0.3
            )
            
            return json.loads(response.choices[0].message.content)
        except Exception as e:
            print(f"Error analyzing seasonal patterns: {e}")
            return {"error": str(e)}
    
    async def generate_redistribution_suggestions(self, inventory_data: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """Generate redistribution suggestions across locations"""
        try:
            prompt = f"""
            Analyze inventory distribution and suggest optimal redistribution:
            
            {json.dumps(inventory_data, indent=2)}
            
            Consider:
            1. Stock levels across locations
            2. Demand patterns
            3. Geographic proximity
            4. Transportation costs
            5. Urgency of needs
            
            Provide specific redistribution suggestions with:
            - From/to locations
            - Medicine and quantity
            - Reason and benefit
            - Priority level
            
            Format as JSON array of redistribution suggestions.
            """
            
            response = await asyncio.to_thread(
                self.client.chat.completions.create,
                model=self.model,
                messages=[{"role": "user", "content": prompt}],
                temperature=0.4
            )
            
            return json.loads(response.choices[0].message.content)
        except Exception as e:
            print(f"Error generating redistribution suggestions: {e}")
            return []




