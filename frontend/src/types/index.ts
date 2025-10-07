export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  role: UserRole
  phoneNumber?: string
  address?: string
  city?: string
  state?: string
  zipCode?: string
  country?: string
  latitude?: number
  longitude?: number
  businessName?: string
  businessType?: string
  licenseNumber?: string
  isActive: boolean
  createdAt: string
  lastLoginAt?: string
}

export enum UserRole {
  PATIENT = 'patient',
  DOCTOR = 'doctor',
  PHARMACY = 'pharmacy',
  HOSPITAL = 'hospital',
  SUPPLIER = 'supplier',
  ADMIN = 'admin',
  MANAGER = 'manager',
}

export interface Medicine {
  id: string
  name: string
  genericName: string
  brandName?: string
  category: string
  subCategory?: string
  description?: string
  dosageForm?: string
  strength?: string
  manufacturer?: string
  activeIngredients?: string[]
  sideEffects?: string[]
  contraindications?: string[]
  interactions?: string[]
  prescriptionRequired?: boolean
  controlledSubstance?: boolean
  storageConditions?: {
    temperature: string
    humidity: string
    light: string
  }
  searchCount: number
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface Inventory {
  id: string
  userId: string
  medicineId: string
  currentStock: number
  minimumStock: number
  maximumStock: number
  reorderPoint: number
  reorderQuantity: number
  unitPrice?: number
  sellingPrice?: number
  expirationDate?: string
  lastRestockedAt?: string
  lastUpdatedAt?: string
  batchInfo?: {
    batchNumber: string
    supplier: string
    receivedDate: string
    expiryDate: string
  }
  location?: {
    shelf: string
    section: string
    position: string
  }
  isActive: boolean
  notes?: string
  createdAt: string
  updatedAt: string
  medicine?: Medicine
  user?: User
}

export interface Transaction {
  id: string
  userId: string
  medicineId: string
  type: TransactionType
  status: TransactionStatus
  quantity: number
  unitPrice?: number
  totalPrice?: number
  notes?: string
  metadata?: Record<string, any>
  requestedByUserId?: string
  fulfilledByUserId?: string
  requestedAt?: string
  fulfilledAt?: string
  expectedDeliveryAt?: string
  deliveredAt?: string
  supplierTransactionId?: string
  supplierData?: Record<string, any>
  createdAt: string
  updatedAt: string
  medicine?: Medicine
  user?: User
  requestedBy?: User
  fulfilledBy?: User
}

export enum TransactionType {
  STOCK_IN = 'stock_in',
  STOCK_OUT = 'stock_out',
  STOCK_ADJUSTMENT = 'stock_adjustment',
  STOCK_TRANSFER = 'stock_transfer',
  ORDER_PLACED = 'order_placed',
  ORDER_RECEIVED = 'order_received',
  ORDER_CANCELLED = 'order_cancelled',
  PRESCRIPTION_FILLED = 'prescription_filled',
  PRESCRIPTION_PARTIAL = 'prescription_partial',
  PRESCRIPTION_RETURNED = 'prescription_returned',
  AI_RESTOCK = 'ai_restock',
  AI_REDISTRIBUTE = 'ai_redistribute',
  AI_OPTIMIZE = 'ai_optimize',
  SUPPLIER_SYNC = 'supplier_sync',
  SUPPLIER_ORDER = 'supplier_order',
  SUPPLIER_DELIVERY = 'supplier_delivery',
}

export enum TransactionStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
  FAILED = 'failed',
  PARTIALLY_FULFILLED = 'partially_fulfilled',
  REFUNDED = 'refunded',
}

export interface SearchResult {
  medicines: Medicine[]
  total: number
  hasLocation: boolean
  nearbyAvailability?: {
    medicineId: string
    availability: {
      user: {
        id: string
        businessName: string
        address: string
        city: string
        phoneNumber: string
        role: UserRole
      }
      stock: number
      unitPrice?: number
      sellingPrice?: number
      distance: number
      lastUpdated: string
    }[]
  }[]
}

export interface InventorySummary {
  totalItems: number
  lowStockItems: number
  outOfStockItems: number
  expiringItems: number
}

export interface AIRecommendation {
  id: string
  type: 'restock' | 'redistribute' | 'optimize' | 'alert'
  priority: 'low' | 'medium' | 'high' | 'critical'
  title: string
  description: string
  medicineId?: string
  medicine?: Medicine
  suggestedAction: string
  estimatedImpact: string
  confidence: number
  createdAt: string
}

export interface DemandForecast {
  medicineId: string
  medicine: Medicine
  forecast: {
    date: string
    predictedDemand: number
    confidence: number
  }[]
  trend: 'increasing' | 'decreasing' | 'stable'
  seasonalPattern?: string
  recommendations: string[]
}




