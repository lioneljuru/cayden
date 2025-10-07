import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
})

export const registerSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  role: z.enum(['supplier', 'pharmacy', 'doctor']),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
})

export const supplierSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  description: z.string().optional(),
  apiUrl: z.string().url('Invalid API URL'),
  apiKey: z.string().optional(),
  apiSecret: z.string().optional(),
  isActive: z.boolean(),
  supportedOperations: z.object({
    readInventory: z.boolean(),
    updateInventory: z.boolean(),
    createOrder: z.boolean(),
    trackOrder: z.boolean(),
    getMedicines: z.boolean(),
  }),
})

export const updateSupplierSchema = supplierSchema.partial().extend({
  isActive: z.boolean().optional(),
  isIntegrated: z.boolean().optional(),
})

export const profileSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  phoneNumber: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  zipCode: z.string().optional(),
  country: z.string().optional(),
  businessName: z.string().optional(),
  businessType: z.string().optional(),
  licenseNumber: z.string().optional(),
})

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(8, 'Password must be at least 8 characters'),
  newPassword: z.string().min(8, 'Password must be at least 8 characters'),
  confirmNewPassword: z.string(),
}).refine((data) => data.newPassword === data.confirmNewPassword, {
  message: "Passwords don't match",
  path: ["confirmNewPassword"],
})

export const notificationSettingsSchema = z.object({
  emailNotifications: z.boolean(),
  pushNotifications: z.boolean(),
  orderUpdates: z.boolean(),
  inventoryAlerts: z.boolean(),
  securityAlerts: z.boolean(),
  marketingEmails: z.boolean(),
})

export const searchSchema = z.object({
  query: z.string().min(1, 'Search query is required'),
  filters: z.object({
    status: z.enum(['active', 'inactive', 'all']).optional(),
    type: z.string().optional(),
    date: z.string().optional(),
  }).optional(),
  sort: z.object({
    field: z.string(),
    direction: z.enum(['asc', 'desc']),
  }).optional(),
})

export type LoginFormData = z.infer<typeof loginSchema>
export type RegisterFormData = z.infer<typeof registerSchema>
export type SupplierFormData = z.infer<typeof supplierSchema>
export type UpdateSupplierFormData = z.infer<typeof updateSupplierSchema>
export type ProfileFormData = z.infer<typeof profileSchema>
export type ChangePasswordFormData = z.infer<typeof changePasswordSchema>
export type NotificationSettingsFormData = z.infer<typeof notificationSettingsSchema>
export type SearchFormData = z.infer<typeof searchSchema>