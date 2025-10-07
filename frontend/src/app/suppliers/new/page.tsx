'use client'

import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { Building2, ChevronLeft } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { ErrorBoundary } from '@/components/shared/error-boundary'
import { useCreateSupplier } from '@/hooks/use-suppliers'
import { useForm } from '@/hooks/use-form'
import { supplierSchema, type SupplierFormData } from '@/lib/validations'
import { useRoleAccess } from '@/hooks/use-role-access'
import { PageLoadingState } from '@/components/shared/loading-state'
import { UserRole } from '@/types'
import { FormField } from '@/components/ui/form-field'

function NewSupplierForm() {
  const router = useRouter()
  const { hasAccess, isLoading: isRoleLoading } = useRoleAccess({
    allowedRoles: [UserRole.ADMIN, UserRole.MANAGER],
  })
  const createSupplier = useCreateSupplier()

  const {
    values,
    errors,
    touched,
    isSubmitting,
    setFieldValue,
    setFieldTouched,
    handleSubmit,
  } = useForm<SupplierFormData>({
    schema: supplierSchema,
    onSubmit: async (data) => {
      await createSupplier.mutateAsync(data)
      router.push('/suppliers')
    },
    defaultValues: {
      isActive: true,
      supportedOperations: {
        readInventory: false,
        updateInventory: false,
        createOrder: false,
        trackOrder: false,
        getMedicines: false,
      },
    },
  })

  if (isRoleLoading) {
    return <PageLoadingState message="Loading..." />
  }

  if (!hasAccess) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <Button
            variant="ghost"
            className="mb-4"
            onClick={() => router.back()}
          >
            <ChevronLeft className="h-4 w-4 mr-2" />
            Back to Suppliers
          </Button>
          <h1 className="text-3xl font-bold text-gray-900">Add New Supplier</h1>
          <p className="mt-2 text-gray-600">
            Create a new supplier connection for your medical supply chain
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5" />
                Supplier Information
              </CardTitle>
              <CardDescription>
                Enter the basic information about the supplier
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <CardContent>
                <div className="grid gap-4">
                  <FormField 
                    label="Supplier Name" 
                    error={touched.name && errors.name ? errors.name : undefined}
                  >
                    <Input
                      id="name"
                      placeholder="Enter supplier name"
                      value={values.name}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFieldValue('name', e.target.value)}
                      onBlur={() => setFieldTouched('name')}
                    />
                  </FormField>
                  <FormField 
                    label="Description"
                    error={touched.description && errors.description ? errors.description : undefined}
                  >
                    <Input
                      id="description"
                      placeholder="Enter supplier description"
                      value={values.description}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFieldValue('description', e.target.value)}
                      onBlur={() => setFieldTouched('description')}
                    />
                  </FormField>
                  <FormField 
                    label="API URL"
                    error={touched.apiUrl && errors.apiUrl ? errors.apiUrl : undefined}
                  >
                    <Input
                      id="apiUrl"
                      placeholder="Enter API URL"
                      value={values.apiUrl}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFieldValue('apiUrl', e.target.value)}
                      onBlur={() => setFieldTouched('apiUrl')}
                    />
                  </FormField>
                  <FormField 
                    label="API Key"
                    error={touched.apiKey && errors.apiKey ? errors.apiKey : undefined}
                  >
                    <Input
                      id="apiKey"
                      placeholder="Enter API key"
                      value={values.apiKey}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFieldValue('apiKey', e.target.value)}
                      onBlur={() => setFieldTouched('apiKey')}
                    />
                  </FormField>
                  <FormField 
                    label="API Secret"
                    error={touched.apiSecret && errors.apiSecret ? errors.apiSecret : undefined}
                  >
                    <Input
                      id="apiSecret"
                      placeholder="Enter API secret"
                      value={values.apiSecret}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFieldValue('apiSecret', e.target.value)}
                      onBlur={() => setFieldTouched('apiSecret')}
                    />
                  </FormField>
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="isActive"
                      checked={values.isActive}
                      onCheckedChange={(checked: boolean) => setFieldValue('isActive', checked)}
                    />
                    <Label htmlFor="isActive">Active Supplier</Label>
                  </div>
                </div>
              </CardContent>
              <div className="space-y-4">
                <Label>Supported Operations</Label>
                <div className="grid gap-4">
                  {Object.entries({
                    readInventory: 'Read Inventory',
                    updateInventory: 'Update Inventory',
                    createOrder: 'Create Orders',
                    trackOrder: 'Track Orders',
                    getMedicines: 'Get Medicines',
                  }).map(([key, label]) => (
                    <div key={key} className="flex items-center space-x-2">
                      <Checkbox
                        id={key}
                        checked={values.supportedOperations?.[key as keyof typeof values.supportedOperations] || false}
                        onCheckedChange={(checked: boolean) =>
                          setFieldValue('supportedOperations', {
                            ...values.supportedOperations,
                            [key]: checked,
                          })
                        }
                      />
                      <Label htmlFor={key}>{label}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.back()}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Creating...' : 'Create Supplier'}
                </Button>
              </div>
            </CardContent>
          </Card>
        </form>
      </div>
    </div>
  )
}

export default function NewSupplierPage() {
  return (
    <ErrorBoundary>
      <NewSupplierForm />
    </ErrorBoundary>
  )
}