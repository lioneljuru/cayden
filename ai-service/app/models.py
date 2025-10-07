from pydantic import BaseModel
from typing import List, Optional, Dict, Any
from datetime import datetime
from enum import Enum

class UserRole(str, Enum):
    PATIENT = "patient"
    DOCTOR = "doctor"
    PHARMACY = "pharmacy"
    HOSPITAL = "hospital"
    SUPPLIER = "supplier"
    ADMIN = "admin"

class Priority(str, Enum):
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"
    CRITICAL = "critical"

class RecommendationType(str, Enum):
    RESTOCK = "restock"
    REDISTRIBUTE = "redistribute"
    OPTIMIZE = "optimize"
    ALERT = "alert"

class Trend(str, Enum):
    INCREASING = "increasing"
    DECREASING = "decreasing"
    STABLE = "stable"

class Medicine(BaseModel):
    id: str
    name: str
    generic_name: str
    brand_name: Optional[str] = None
    category: str
    sub_category: Optional[str] = None
    dosage_form: Optional[str] = None
    strength: Optional[str] = None
    manufacturer: Optional[str] = None
    prescription_required: Optional[bool] = None
    controlled_substance: Optional[bool] = None

class Inventory(BaseModel):
    id: str
    user_id: str
    medicine_id: str
    current_stock: int
    minimum_stock: int
    maximum_stock: int
    reorder_point: int
    reorder_quantity: int
    unit_price: Optional[float] = None
    selling_price: Optional[float] = None
    expiration_date: Optional[datetime] = None
    last_restocked_at: Optional[datetime] = None
    last_updated_at: Optional[datetime] = None
    is_active: bool
    medicine: Optional[Medicine] = None

class User(BaseModel):
    id: str
    email: str
    first_name: str
    last_name: str
    role: UserRole
    business_name: Optional[str] = None
    city: Optional[str] = None
    state: Optional[str] = None
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    is_active: bool

class AIRecommendation(BaseModel):
    id: str
    type: RecommendationType
    priority: Priority
    title: str
    description: str
    medicine_id: Optional[str] = None
    medicine: Optional[Medicine] = None
    suggested_action: str
    estimated_impact: str
    confidence: float
    created_at: datetime

class DemandForecast(BaseModel):
    medicine_id: str
    medicine: Medicine
    forecast: List[Dict[str, Any]]
    trend: Trend
    seasonal_pattern: Optional[str] = None
    recommendations: List[str]

class InventorySummary(BaseModel):
    total_items: int
    low_stock_items: int
    out_of_stock_items: int
    expiring_items: int
    total_value: float
    average_stock_level: float

class RedistributionSuggestion(BaseModel):
    from_user_id: str
    to_user_id: str
    medicine_id: str
    quantity: int
    reason: str
    estimated_benefit: str
    priority: Priority

class SeasonalInsight(BaseModel):
    medicine_id: str
    medicine: Medicine
    seasonal_pattern: str
    peak_months: List[int]
    low_months: List[int]
    recommendations: List[str]
    confidence: float

class Alert(BaseModel):
    id: str
    type: str
    priority: Priority
    title: str
    message: str
    medicine_id: Optional[str] = None
    user_id: str
    created_at: datetime
    is_read: bool = False
