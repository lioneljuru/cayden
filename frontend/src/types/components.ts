import { ReactNode } from 'react'
import { UserRole } from './index'

export interface NavigationItem {
  name: string
  href: string
  icon?: ReactNode
  current?: boolean
}

export interface DashboardLayoutProps {
  children: ReactNode
  title: string
  description?: string
  navigation: NavigationItem[]
}

export interface CardProps {
  title: string
  value: string | number
  description?: string
  icon?: ReactNode
  trend?: {
    value: number
    label: string
    direction: 'up' | 'down'
  }
}

export interface QuickActionProps {
  title: string
  icon: ReactNode
  onClick?: () => void
  href?: string
  disabled?: boolean
}

export interface StatsCardProps {
  title: string
  value: string | number
  icon: ReactNode
  description?: string
  trend?: {
    value: number
    direction: 'up' | 'down'
    label: string
  }
}

export interface UserProfileProps {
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
  businessName?: string
  businessType?: string
  licenseNumber?: string
  isActive: boolean
  createdAt: string
}

export interface SupplierCardProps {
  id: string
  name: string
  status: 'active' | 'inactive' | 'pending'
  apiEndpoint: string
  lastSync: string | null
  supportedOperations: string[]
  onEdit?: (id: string) => void
  onDelete?: (id: string) => void
  canEditSuppliers?: boolean
  canDeleteSuppliers?: boolean
}

export interface ErrorBoundaryProps {
  children: ReactNode
  fallback?: ReactNode
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void
}

export interface LoadingStateProps {
  message?: string
  size?: 'small' | 'medium' | 'large'
}

export interface FormFieldProps {
  label: string
  error?: string
  required?: boolean
  children: ReactNode
}

export interface AlertProps {
  title?: string
  description: string
  variant?: 'default' | 'destructive' | 'success'
  icon?: ReactNode
  onClose?: () => void
}

export interface ConfirmDialogProps {
  title: string
  description: string
  open: boolean
  onConfirm: () => void
  onCancel: () => void
  confirmText?: string
  cancelText?: string
  variant?: 'default' | 'destructive'
}

export interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
  siblingCount?: number
}

export interface SearchBarProps {
  onSearch: (query: string) => void
  placeholder?: string
  debounceMs?: number
}

export interface FilterProps {
  options: {
    label: string
    value: string
  }[]
  value: string
  onChange: (value: string) => void
  label?: string
}

export interface SortProps {
  options: {
    label: string
    value: string
  }[]
  value: string
  onChange: (value: string) => void
  label?: string
}