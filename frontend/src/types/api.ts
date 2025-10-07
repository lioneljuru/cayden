export interface ApiError {
  message: string
  statusCode: number
  error: string
}

export interface PaginatedResponse<T> {
  data: T[]
  meta: {
    total: number
    page: number
    limit: number
    totalPages: number
  }
}

export interface Supplier {
  id: string
  name: string
  description: string
  apiUrl: string
  isActive: boolean
  isIntegrated: boolean
  lastSyncAt: string | null
  supportedOperations: {
    readInventory: boolean
    updateInventory: boolean
    createOrder: boolean
    trackOrder: boolean
    getMedicines: boolean
  }
  createdAt: string
  updatedAt: string
}

export interface CreateSupplierDto {
  name: string
  description?: string
  apiUrl: string
  apiKey?: string
  apiSecret?: string
  supportedOperations: {
    readInventory: boolean
    updateInventory: boolean
    createOrder: boolean
    trackOrder: boolean
    getMedicines: boolean
  }
}

export interface UpdateSupplierDto extends Partial<CreateSupplierDto> {
  isActive?: boolean
  isIntegrated?: boolean
}

export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  role: string
  phoneNumber?: string
  address?: string
  city?: string
  state?: string
  zipCode?: string
  country?: string
  businessName?: string
  businessType?: string
  licenseNumber?: string
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface CreateUserDto {
  email: string
  password: string
  firstName: string
  lastName: string
  role: string
  phoneNumber?: string
  address?: string
  city?: string
  state?: string
  zipCode?: string
  country?: string
  businessName?: string
  businessType?: string
  licenseNumber?: string
}

export interface UpdateUserDto extends Partial<Omit<CreateUserDto, 'password'>> {
  currentPassword?: string
  newPassword?: string
}

export interface LoginResponse {
  accessToken: string
  user: User
}

export interface AuthResponse {
  user: User
}

export interface ErrorResponse {
  statusCode: number
  message: string
  error: string
}