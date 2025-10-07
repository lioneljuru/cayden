import { 
  useMutation, 
  useQuery, 
  useQueryClient,
  UseMutationResult,
  UseQueryResult
} from '@tanstack/react-query'
import { AxiosError } from 'axios'
import { apiClient } from '@/lib/api-client'
import { queryKeys } from '@/lib/react-query'
import { CreateSupplierDto, Supplier, UpdateSupplierDto } from '@/types/api'
import { useToast } from '@/components/ui/use-toast'

type SupplierError = {
  message: string
  errors?: Record<string, string[]>
}

type MutationContext = {
  previousSuppliers?: Supplier[]
  previousSupplier?: Supplier
}

export function useSuppliers(): UseQueryResult<Supplier[], AxiosError<SupplierError>> {
  const { toast } = useToast()

  return useQuery<Supplier[], AxiosError<SupplierError>>({
    queryKey: queryKeys.suppliers.all,
    queryFn: async () => {
      try {
        const { data } = await apiClient.get<Supplier[]>('/suppliers')
        return data
      } catch (error: any) {
        const errorMessage = error.response?.data?.message || 'Failed to fetch suppliers'
        toast({
          title: 'Error',
          description: errorMessage,
          variant: 'destructive',
        })
        throw error
      }
    },
    retry: (failureCount, error: any) => {
      // Don't retry on 401 or 403
      if (error.response?.status === 401 || error.response?.status === 403) {
        return false
      }
      // Retry up to 2 times for other errors
      return failureCount < 2
    },
  })
}

export function useSupplier(id: string) {
  return useQuery({
    queryKey: queryKeys.suppliers.detail(id),
    queryFn: async () => {
      const { data } = await apiClient.get<Supplier>(`/suppliers/${id}`)
      return data
    },
    enabled: !!id,
  })
}

export function useCreateSupplier(): UseMutationResult<
  Supplier,
  AxiosError<SupplierError>,
  CreateSupplierDto
> {
  const queryClient = useQueryClient()
  const { toast } = useToast()

  return useMutation<Supplier, AxiosError<SupplierError>, CreateSupplierDto>({
    mutationFn: async (data: CreateSupplierDto) => {
      try {
        const response = await apiClient.post<Supplier>('/suppliers', data)
        return response.data
      } catch (error: any) {
        const errorMessage = error.response?.data?.message || 'Failed to create supplier'
        throw new Error(errorMessage)
      }
    },
    onSuccess: (newSupplier) => {
      // Optimistically update the suppliers list
      queryClient.setQueryData<Supplier[]>(queryKeys.suppliers.all, (old) => {
        return old ? [...old, newSupplier] : [newSupplier]
      })
      
      // Invalidate to ensure data consistency
      queryClient.invalidateQueries({ queryKey: queryKeys.suppliers.all })
      
      toast({
        title: 'Success',
        description: 'Supplier created successfully',
      })
    },
    onError: (error: Error) => {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      })
    },
  })
}

export function useUpdateSupplier(): UseMutationResult<
  Supplier,
  AxiosError<SupplierError>,
  { id: string; data: UpdateSupplierDto },
  MutationContext
> {
  const queryClient = useQueryClient()
  const { toast } = useToast()

  return useMutation<
    Supplier,
    AxiosError<SupplierError>,
    { id: string; data: UpdateSupplierDto },
    MutationContext
  >({
    mutationFn: async ({ id, data }: { id: string; data: UpdateSupplierDto }) => {
      try {
        const response = await apiClient.patch<Supplier>(`/suppliers/${id}`, data)
        return response.data
      } catch (error: any) {
        const errorMessage = error.response?.data?.message || 'Failed to update supplier'
        throw new Error(errorMessage)
      }
    },
    onMutate: async ({ id, data }) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.suppliers.all })
      await queryClient.cancelQueries({ queryKey: queryKeys.suppliers.detail(id) })

      const previousSuppliers = queryClient.getQueryData<Supplier[]>(queryKeys.suppliers.all)
      const previousSupplier = queryClient.getQueryData<Supplier>(queryKeys.suppliers.detail(id))

      if (previousSuppliers) {
        queryClient.setQueryData<Supplier[]>(queryKeys.suppliers.all, old => {
          return old?.map(supplier => supplier.id === id ? { ...supplier, ...data } : supplier) ?? []
        })
      }

      if (previousSupplier) {
        queryClient.setQueryData<Supplier>(queryKeys.suppliers.detail(id), old => {
          return old ? { ...old, ...data } : old
        })
      }

      return { previousSuppliers, previousSupplier }
    },
    onSuccess: (updatedSupplier) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.suppliers.all })
      queryClient.invalidateQueries({ queryKey: queryKeys.suppliers.detail(updatedSupplier.id) })
      toast({
        title: 'Success',
        description: 'Supplier updated successfully',
      })
    },
    onError: (error: Error, variables, context) => {
      if (context?.previousSuppliers) {
        queryClient.setQueryData(queryKeys.suppliers.all, context.previousSuppliers)
      }
      if (context?.previousSupplier) {
        queryClient.setQueryData(queryKeys.suppliers.detail(variables.id), context.previousSupplier)
      }
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      })
    },
  })
}

export function useDeleteSupplier(): UseMutationResult<
  string,
  AxiosError<SupplierError>,
  string,
  MutationContext
> {
  const queryClient = useQueryClient()
  const { toast } = useToast()

  return useMutation<string, AxiosError<SupplierError>, string, MutationContext>({
    mutationFn: async (id: string) => {
      try {
        await apiClient.delete(`/suppliers/${id}`)
        return id
      } catch (error: any) {
        const errorMessage = error.response?.data?.message || 'Failed to delete supplier'
        throw new Error(errorMessage)
      }
    },
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.suppliers.all })

      const previousSuppliers = queryClient.getQueryData<Supplier[]>(queryKeys.suppliers.all)

      if (previousSuppliers) {
        queryClient.setQueryData<Supplier[]>(queryKeys.suppliers.all, old => {
          return old?.filter(supplier => supplier.id !== id) ?? []
        })
      }

      return { previousSuppliers }
    },
    onSuccess: (id) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.suppliers.all })
      queryClient.removeQueries({ queryKey: queryKeys.suppliers.detail(id) })
      toast({
        title: 'Success',
        description: 'Supplier deleted successfully',
      })
    },
    onError: (error: Error, id, context) => {
      if (context?.previousSuppliers) {
        queryClient.setQueryData(queryKeys.suppliers.all, context.previousSuppliers)
      }
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      })
    },
  })
}

export function useSearchSuppliers(query: string) {
  return useQuery({
    queryKey: queryKeys.suppliers.search(query),
    queryFn: async () => {
      const { data } = await apiClient.get<Supplier[]>('/suppliers', {
        params: { search: query },
      })
      return data
    },
    enabled: !!query,
  })
}