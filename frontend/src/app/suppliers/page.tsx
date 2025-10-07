'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { Building2, CheckCircle, Globe, Plus, Search, XCircle } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { ErrorBoundary } from '@/components/shared/error-boundary'
import { LoadingState, PageLoadingState } from '@/components/shared/loading-state'
import { SupplierCardProps } from '@/types/components'
import { useSuppliers, useDeleteSupplier } from '@/hooks/use-suppliers'
import { useRoleAccess, useRoleFeatures } from '@/hooks/use-role-access'
import { UserRole } from '@/types'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

function SupplierCard({ 
  id, 
  name, 
  status, 
  apiEndpoint, 
  lastSync, 
  supportedOperations,
  onEdit,
  onDelete,
  canEditSuppliers,
  canDeleteSuppliers
}: SupplierCardProps) {
  const router = useRouter()

  return (
    <Card className="hover:shadow-lg transition-shadow cursor-pointer">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-2">
            <Building2 className="h-5 w-5 text-blue-600" />
            <CardTitle className="text-lg">{name}</CardTitle>
          </div>
          <div className="flex space-x-1">
            {status === 'active' ? (
              <Badge variant="default" className="bg-green-100 text-green-800">
                <CheckCircle className="h-3 w-3 mr-1" />
                Active
              </Badge>
            ) : status === 'inactive' ? (
              <Badge variant="secondary" className="bg-red-100 text-red-800">
                <XCircle className="h-3 w-3 mr-1" />
                Inactive
              </Badge>
            ) : (
              <Badge variant="outline" className="bg-yellow-100 text-yellow-800">
                Pending
              </Badge>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div>
            <p className="text-sm font-medium text-gray-700">API Endpoint</p>
            <p className="text-sm text-gray-500 truncate">{apiEndpoint}</p>
          </div>
          
          {lastSync && (
            <div>
              <p className="text-sm font-medium text-gray-700">Last Sync</p>
              <p className="text-sm text-gray-500">
                {new Date(lastSync).toLocaleDateString()}
              </p>
            </div>
          )}

          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">Supported Operations</p>
            <div className="flex flex-wrap gap-1">
              {supportedOperations.map((operation) => (
                <Badge key={operation} variant="outline" className="text-xs">
                  {operation}
                </Badge>
              ))}
            </div>
          </div>

          <div className="pt-2 flex gap-2">
            <Button 
              variant="outline" 
              size="sm" 
              className="flex-1"
              onClick={() => router.push(`/suppliers/${id}`)}
            >
              View Details
            </Button>
            {canEditSuppliers && onEdit && (
              <Button
                variant="outline"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation()
                  onEdit(id)
                }}
              >
                Edit
              </Button>
            )}
            {canDeleteSuppliers && onDelete && (
              <Button
                variant="destructive"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation()
                  onDelete(id)
                }}
              >
                Delete
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function DeleteConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  supplierName,
}: {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  supplierName: string
}) {
  return (
    <AlertDialog open={isOpen}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete Supplier</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to delete {supplierName}? This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={onClose}>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm} className="bg-destructive text-destructive-foreground">
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

function SuppliersContent() {
  const [searchTerm, setSearchTerm] = useState('')
  const [deleteSupplier, setDeleteSupplier] = useState<{ id: string; name: string } | null>(null)
  const router = useRouter()
  
  const { hasAccess, isLoading: isRoleLoading } = useRoleAccess({
    allowedRoles: [UserRole.ADMIN, UserRole.MANAGER, UserRole.PHARMACY],
  })
  const { canManageSuppliers, canEditSuppliers, canDeleteSuppliers } = useRoleFeatures()

  const { data: suppliers, isLoading: isSuppliersLoading, error } = useSuppliers()
  const deleteMutation = useDeleteSupplier()

  const isLoading = isRoleLoading || isSuppliersLoading

  if (!hasAccess) {
    return null
  }

  const handleEdit = (id: string) => {
    router.push(`/suppliers/${id}/edit`)
  }

  const handleDelete = async (id: string) => {
    await deleteMutation.mutateAsync(id)
    setDeleteSupplier(null)
  }

  const filteredSuppliers = suppliers?.filter(supplier =>
    supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    supplier.description?.toLowerCase().includes(searchTerm.toLowerCase())
  ) || []

  if (isLoading) {
    return <PageLoadingState message="Loading suppliers..." />
  }

  if (error) {
    return (
      <Alert variant="destructive" className="m-4">
        <AlertDescription>
          {error instanceof Error ? error.message : 'Failed to load suppliers. Please try again.'}
        </AlertDescription>
      </Alert>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Suppliers</h1>
              <p className="mt-2 text-gray-600">
                Manage and monitor your medical supply suppliers
              </p>
            </div>
            {canManageSuppliers && (
              <Button onClick={() => router.push('/suppliers/new')}>
                <Plus className="h-4 w-4 mr-2" />
                Add Supplier
              </Button>
            )}
          </div>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search suppliers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Suppliers Grid */}
        {filteredSuppliers.length === 0 ? (
          <Card>
            <CardContent className="pt-6">
              <div className="text-center py-12">
                <Building2 className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">No suppliers found</h3>
                <p className="mt-1 text-sm text-gray-500">
                  {searchTerm ? 'Try adjusting your search terms.' : 'Get started by adding your first supplier.'}
                </p>
                {!searchTerm && canManageSuppliers && (
                  <div className="mt-6">
                    <Button onClick={() => router.push('/suppliers/new')}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add Supplier
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSuppliers.map((supplier) => (
              <SupplierCard
                key={supplier.id}
                id={supplier.id}
                name={supplier.name}
                status={supplier.isActive ? 'active' : 'inactive'}
                apiEndpoint={supplier.apiUrl}
                lastSync={supplier.lastSyncAt}
                supportedOperations={Object.entries(supplier.supportedOperations)
                  .filter(([_, enabled]) => enabled)
                  .map(([op]) => op.replace(/([A-Z])/g, ' $1').trim())}
                onEdit={handleEdit}
                onDelete={(id) => setDeleteSupplier({ id, name: supplier.name })}
                canEditSuppliers={canEditSuppliers}
                canDeleteSuppliers={canDeleteSuppliers}
              />
            ))}
          </div>
        )}

        {deleteSupplier && (
          <DeleteConfirmDialog
            isOpen={true}
            onClose={() => setDeleteSupplier(null)}
            onConfirm={() => handleDelete(deleteSupplier.id)}
            supplierName={deleteSupplier.name}
          />
        )}
      </div>
    </div>
  )
}

export default function SuppliersPage() {
  return (
    <ErrorBoundary>
      <SuppliersContent />
    </ErrorBoundary>
  )
}