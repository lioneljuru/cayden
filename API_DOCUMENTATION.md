# Medical Supply Tracker - API Documentation

This document provides comprehensive API documentation for the Medical Supply Tracker system.

## 🔗 Base URLs

- **Backend API**: `http://localhost:3001/api/v1`
- **AI Service**: `http://localhost:8001`
- **Frontend**: `http://localhost:3000`

## 🔐 Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

### Authentication Endpoints

#### POST /auth/register
Register a new user account.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securepassword",
  "firstName": "John",
  "lastName": "Doe",
  "role": "pharmacy",
  "phoneNumber": "+1234567890",
  "address": "123 Main St",
  "city": "New York",
  "state": "NY",
  "zipCode": "10001",
  "country": "USA",
  "businessName": "Main Street Pharmacy",
  "businessType": "pharmacy",
  "licenseNumber": "PH123456"
}
```

**Response:**
```json
{
  "id": "uuid",
  "email": "user@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "role": "pharmacy",
  "isActive": true,
  "createdAt": "2024-01-01T00:00:00Z"
}
```

#### POST /auth/login
Authenticate user and get access token.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securepassword"
}
```

**Response:**
```json
{
  "access_token": "jwt-token",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "role": "pharmacy"
  }
}
```

#### GET /auth/profile
Get current user profile.

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "id": "uuid",
  "email": "user@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "role": "pharmacy",
  "businessName": "Main Street Pharmacy",
  "city": "New York",
  "isActive": true,
  "createdAt": "2024-01-01T00:00:00Z"
}
```

## 🔍 Search Endpoints

#### GET /search/medicines
Search for medicines with optional location-based availability.

**Query Parameters:**
- `query` (string, optional): Search term
- `category` (string, optional): Medicine category filter
- `prescriptionRequired` (boolean, optional): Filter by prescription requirement
- `latitude` (number, optional): User latitude for location search
- `longitude` (number, optional): User longitude for location search
- `radius` (number, optional): Search radius in km (default: 10)
- `minStock` (number, optional): Minimum stock level (default: 1)
- `limit` (number, optional): Results limit (default: 20)
- `offset` (number, optional): Results offset (default: 0)

**Example Request:**
```
GET /search/medicines?query=aspirin&latitude=40.7128&longitude=-74.0060&radius=5
```

**Response:**
```json
{
  "medicines": [
    {
      "id": "uuid",
      "name": "Aspirin",
      "genericName": "Acetylsalicylic Acid",
      "category": "painkiller",
      "prescriptionRequired": false,
      "strength": "325mg",
      "manufacturer": "Bayer"
    }
  ],
  "total": 1,
  "hasLocation": true,
  "nearbyAvailability": [
    {
      "medicineId": "uuid",
      "availability": [
        {
          "user": {
            "id": "uuid",
            "businessName": "Main Street Pharmacy",
            "address": "123 Main St",
            "city": "New York",
            "phoneNumber": "+1234567890",
            "role": "pharmacy"
          },
          "stock": 50,
          "unitPrice": 5.99,
          "sellingPrice": 7.99,
          "distance": 2.5,
          "lastUpdated": "2024-01-01T00:00:00Z"
        }
      ]
    }
  ]
}
```

#### GET /search/categories
Get all available medicine categories.

**Response:**
```json
[
  "antibiotic",
  "painkiller",
  "vitamin",
  "antihistamine",
  "antacid"
]
```

#### GET /search/popular
Get popular medicines based on search count.

**Query Parameters:**
- `limit` (number, optional): Number of results (default: 10)

**Response:**
```json
[
  {
    "id": "uuid",
    "name": "Aspirin",
    "genericName": "Acetylsalicylic Acid",
    "searchCount": 150
  }
]
```

## 💊 Medicine Endpoints

#### GET /medicines
Get list of medicines with optional filtering.

**Query Parameters:**
- `category` (string, optional): Filter by category
- `prescriptionRequired` (boolean, optional): Filter by prescription requirement
- `limit` (number, optional): Results limit (default: 20)
- `offset` (number, optional): Results offset (default: 0)

**Response:**
```json
{
  "medicines": [
    {
      "id": "uuid",
      "name": "Aspirin",
      "genericName": "Acetylsalicylic Acid",
      "category": "painkiller",
      "prescriptionRequired": false,
      "strength": "325mg",
      "manufacturer": "Bayer"
    }
  ],
  "total": 1,
  "limit": 20,
  "offset": 0
}
```

#### GET /medicines/{id}
Get specific medicine details.

**Response:**
```json
{
  "id": "uuid",
  "name": "Aspirin",
  "genericName": "Acetylsalicylic Acid",
  "brandName": "Bayer Aspirin",
  "category": "painkiller",
  "description": "Pain reliever and anti-inflammatory",
  "dosageForm": "tablet",
  "strength": "325mg",
  "manufacturer": "Bayer",
  "activeIngredients": ["Acetylsalicylic Acid"],
  "sideEffects": ["Stomach irritation", "Nausea"],
  "contraindications": ["Bleeding disorders", "Peptic ulcer"],
  "prescriptionRequired": false,
  "controlledSubstance": false,
  "storageConditions": {
    "temperature": "Room temperature",
    "humidity": "Low humidity",
    "light": "Protect from light"
  }
}
```

#### POST /medicines
Create a new medicine (Admin/Supplier only).

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "name": "New Medicine",
  "genericName": "Generic Name",
  "category": "painkiller",
  "description": "Medicine description",
  "dosageForm": "tablet",
  "strength": "500mg",
  "manufacturer": "Pharma Corp",
  "prescriptionRequired": true
}
```

## 📦 Inventory Endpoints

#### GET /inventory
Get user's inventory items.

**Headers:** `Authorization: Bearer <token>`

**Query Parameters:**
- `includeExpired` (boolean, optional): Include expired items (default: false)

**Response:**
```json
[
  {
    "id": "uuid",
    "medicineId": "uuid",
    "currentStock": 100,
    "minimumStock": 20,
    "maximumStock": 500,
    "reorderPoint": 30,
    "reorderQuantity": 100,
    "unitPrice": 5.99,
    "sellingPrice": 7.99,
    "expirationDate": "2025-12-31",
    "lastRestockedAt": "2024-01-01T00:00:00Z",
    "medicine": {
      "id": "uuid",
      "name": "Aspirin",
      "genericName": "Acetylsalicylic Acid"
    }
  }
]
```

#### POST /inventory
Add new inventory item.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "medicineId": "uuid",
  "currentStock": 100,
  "minimumStock": 20,
  "maximumStock": 500,
  "reorderPoint": 30,
  "reorderQuantity": 100,
  "unitPrice": 5.99,
  "sellingPrice": 7.99,
  "expirationDate": "2025-12-31",
  "batchInfo": {
    "batchNumber": "BATCH001",
    "supplier": "Pharma Corp",
    "receivedDate": "2024-01-01",
    "expiryDate": "2025-12-31"
  }
}
```

#### GET /inventory/summary
Get inventory summary statistics.

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "totalItems": 50,
  "lowStockItems": 5,
  "outOfStockItems": 2,
  "expiringItems": 3
}
```

#### GET /inventory/low-stock
Get low stock items.

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
[
  {
    "id": "uuid",
    "medicine": {
      "name": "Aspirin",
      "genericName": "Acetylsalicylic Acid"
    },
    "currentStock": 15,
    "reorderPoint": 20,
    "isLowStock": true
  }
]
```

#### PATCH /inventory/{id}/adjust-stock
Adjust stock quantity.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "quantity": -5,
  "reason": "Sold to customer",
  "notes": "Customer purchase"
}
```

## 📊 Transaction Endpoints

#### GET /transactions
Get user's transactions.

**Headers:** `Authorization: Bearer <token>`

**Query Parameters:**
- `type` (string, optional): Filter by transaction type
- `status` (string, optional): Filter by transaction status
- `limit` (number, optional): Results limit (default: 20)
- `offset` (number, optional): Results offset (default: 0)

**Response:**
```json
{
  "transactions": [
    {
      "id": "uuid",
      "type": "stock_out",
      "status": "completed",
      "quantity": 10,
      "unitPrice": 5.99,
      "totalPrice": 59.90,
      "notes": "Customer purchase",
      "createdAt": "2024-01-01T00:00:00Z",
      "medicine": {
        "name": "Aspirin",
        "genericName": "Acetylsalicylic Acid"
      }
    }
  ],
  "total": 1,
  "limit": 20,
  "offset": 0
}
```

#### POST /transactions
Create new transaction.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "type": "stock_out",
  "medicineId": "uuid",
  "quantity": 10,
  "unitPrice": 5.99,
  "totalPrice": 59.90,
  "notes": "Customer purchase"
}
```

#### GET /transactions/stats
Get transaction statistics.

**Headers:** `Authorization: Bearer <token>`

**Query Parameters:**
- `days` (number, optional): Analysis period in days (default: 30)

**Response:**
```json
[
  {
    "type": "stock_out",
    "status": "completed",
    "count": 25,
    "totalQuantity": 250,
    "totalValue": 1497.50
  }
]
```

## 🤖 AI Service Endpoints

#### GET /recommendations/inventory/{user_id}
Get AI-powered inventory recommendations.

**Response:**
```json
{
  "user_id": "uuid",
  "analysis": {
    "total_items": 50,
    "low_stock_items": 5,
    "out_of_stock_items": 2,
    "expiring_items": 3,
    "total_value": 25000.00
  },
  "recommendations": [
    {
      "type": "restock",
      "priority": "high",
      "title": "Low Stock Alert: Aspirin",
      "description": "Current stock is below reorder point",
      "suggested_action": "Order 100 units",
      "confidence": 0.9
    }
  ]
}
```

#### GET /forecast/demand/{medicine_id}
Get demand forecast for a medicine.

**Query Parameters:**
- `days` (number, optional): Forecast period in days (default: 30)

**Response:**
```json
{
  "medicine_id": "uuid",
  "forecast_days": 30,
  "forecast": [
    {
      "date": "2024-01-02",
      "predicted_demand": 15.5,
      "confidence": 0.85
    }
  ],
  "trend": "increasing",
  "seasonal_pattern": "Peak in winter months"
}
```

#### GET /optimization/stock/{user_id}
Get stock optimization recommendations.

**Response:**
```json
{
  "user_id": "uuid",
  "summary": {
    "total_items": 50,
    "low_stock_items": 5,
    "out_of_stock_items": 2,
    "expiring_items": 3,
    "total_value": 25000.00
  },
  "optimization_recommendations": [
    {
      "type": "optimize",
      "priority": "medium",
      "title": "Optimize Reorder Points",
      "description": "Current reorder points may be too conservative",
      "suggested_action": "Increase reorder points by 20%",
      "confidence": 0.8
    }
  ]
}
```

#### GET /alerts/{user_id}
Get alerts for a user.

**Response:**
```json
{
  "user_id": "uuid",
  "alerts": [
    {
      "id": "low_stock_uuid",
      "type": "low_stock",
      "priority": "high",
      "title": "Low Stock: Aspirin",
      "message": "Current stock (15) is below reorder point (20)",
      "medicine_id": "uuid",
      "created_at": "2024-01-01T00:00:00Z",
      "is_read": false
    }
  ],
  "total_alerts": 1,
  "unread_count": 1
}
```

## 🏥 User Management Endpoints

#### GET /users
Get list of users (Admin only).

**Headers:** `Authorization: Bearer <token>`

**Query Parameters:**
- `role` (string, optional): Filter by user role
- `isActive` (boolean, optional): Filter by active status

**Response:**
```json
[
  {
    "id": "uuid",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "pharmacy",
    "businessName": "Main Street Pharmacy",
    "city": "New York",
    "isActive": true,
    "createdAt": "2024-01-01T00:00:00Z"
  }
]
```

#### GET /users/role/{role}
Get users by role.

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
[
  {
    "id": "uuid",
    "email": "pharmacy@example.com",
    "businessName": "Main Street Pharmacy",
    "city": "New York",
    "latitude": 40.7128,
    "longitude": -74.0060
  }
]
```

## 🔧 Error Responses

All endpoints may return the following error responses:

### 400 Bad Request
```json
{
  "statusCode": 400,
  "message": "Validation failed",
  "error": "Bad Request"
}
```

### 401 Unauthorized
```json
{
  "statusCode": 401,
  "message": "Unauthorized",
  "error": "Unauthorized"
}
```

### 403 Forbidden
```json
{
  "statusCode": 403,
  "message": "Forbidden",
  "error": "Forbidden"
}
```

### 404 Not Found
```json
{
  "statusCode": 404,
  "message": "Resource not found",
  "error": "Not Found"
}
```

### 500 Internal Server Error
```json
{
  "statusCode": 500,
  "message": "Internal server error",
  "error": "Internal Server Error"
}
```

## 📝 Data Models

### User Roles
- `patient`: Individual patients
- `doctor`: Healthcare providers
- `pharmacy`: Pharmacy businesses
- `hospital`: Hospital facilities
- `supplier`: Medicine suppliers
- `admin`: System administrators

### Transaction Types
- `stock_in`: Stock received
- `stock_out`: Stock sold/used
- `stock_adjustment`: Manual stock adjustment
- `stock_transfer`: Transfer between locations
- `order_placed`: Order placed with supplier
- `order_received`: Order received from supplier
- `prescription_filled`: Prescription filled
- `ai_restock`: AI-suggested restock
- `ai_redistribute`: AI-suggested redistribution

### Transaction Status
- `pending`: Transaction pending
- `in_progress`: Transaction in progress
- `completed`: Transaction completed
- `cancelled`: Transaction cancelled
- `failed`: Transaction failed
- `partially_fulfilled`: Partially fulfilled
- `refunded`: Transaction refunded

## 🔄 Rate Limiting

The API implements rate limiting to prevent abuse:
- **General endpoints**: 100 requests per 15 minutes
- **Search endpoints**: 200 requests per 15 minutes
- **AI endpoints**: 50 requests per 15 minutes

Rate limit headers are included in responses:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1640995200
```

## 📊 Pagination

List endpoints support pagination with the following parameters:
- `limit`: Number of items per page (default: 20, max: 100)
- `offset`: Number of items to skip (default: 0)

Pagination metadata is included in responses:
```json
{
  "data": [...],
  "total": 150,
  "limit": 20,
  "offset": 0,
  "hasMore": true
}
```

## 🔍 Filtering and Sorting

Many endpoints support filtering and sorting:

### Filtering
Use query parameters to filter results:
```
GET /medicines?category=painkiller&prescriptionRequired=false
```

### Sorting
Use `sort` parameter with field name and direction:
```
GET /medicines?sort=name:asc
GET /transactions?sort=createdAt:desc
```

## 📱 Mobile API Support

The API is optimized for mobile applications:
- JSON responses
- RESTful design
- Efficient pagination
- Location-based search
- Offline-capable endpoints

## 🔐 Security Features

- JWT authentication
- Role-based access control
- Input validation
- SQL injection prevention
- XSS protection
- CORS configuration
- Rate limiting
- Request logging
