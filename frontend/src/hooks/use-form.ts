import { useState, FormEvent } from 'react'
import { z } from 'zod'
import { useToast } from '@/components/ui/use-toast'
import { AxiosError } from 'axios'

type ApiErrorResponse = {
  message: string
  errors?: Record<string, string[]>
}

interface UseFormOptions<T> {
  schema: z.ZodType<T>
  onSubmit: (data: T) => Promise<void>
  defaultValues?: Partial<T>
}

interface FormState<T> {
  values: Partial<T>
  errors: Record<string, string>
  touched: Record<string, boolean>
  isSubmitting: boolean
}

export function useForm<T extends Record<string, any>>({
  schema,
  onSubmit,
  defaultValues = {},
}: UseFormOptions<T>) {
  const { toast } = useToast()
  const [formState, setFormState] = useState<FormState<T>>({
    values: defaultValues,
    errors: {},
    touched: {},
    isSubmitting: false,
  })

  const validateField = (name: keyof T, value: any) => {
    try {
      // Create a partial schema with just this field
      const partialSchema = z.object({ [name as string]: (schema as any)._def.shape()[name] })
      // Validate the field in context
      partialSchema.parse({ [name]: value })
      return ''
    } catch (error) {
      if (error instanceof z.ZodError) {
        // Get the first error message for this field
        const fieldError = error.errors.find(err => err.path[0] === name)
        return fieldError?.message || 'Invalid value'
      }
      return 'Invalid value'
    }
  }

  const setFieldValue = (name: keyof T, value: any) => {
    setFormState((prev) => ({
      ...prev,
      values: { ...prev.values, [name]: value },
      touched: { ...prev.touched, [name]: true },
      errors: {
        ...prev.errors,
        [name]: validateField(name, value),
      },
    }))
  }

  const setFieldTouched = (name: keyof T, touched = true) => {
    setFormState((prev) => ({
      ...prev,
      touched: { ...prev.touched, [name]: touched },
      errors: {
        ...prev.errors,
        [name]: touched ? validateField(name, prev.values[name as keyof T]) : prev.errors[name as string],
      },
    }))
  }

  const validateForm = () => {
    try {
      schema.parse(formState.values)
      return {}
    } catch (error) {
      if (error instanceof z.ZodError) {
        return error.errors.reduce(
          (acc, curr) => ({
            ...acc,
            [curr.path[0]]: curr.message,
          }),
          {}
        )
      }
      return {}
    }
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const errors = validateForm()
    const hasErrors = Object.keys(errors).length > 0

    setFormState((prev) => ({
      ...prev,
      errors,
      touched: Object.keys(prev.values).reduce(
        (acc, key) => ({ ...acc, [key]: true }),
        {}
      ),
    }))

    if (hasErrors) {
      toast({
        title: 'Validation Error',
        description: 'Please fix the form errors before submitting.',
        variant: 'destructive',
      })
      return
    }

    setFormState((prev) => ({ ...prev, isSubmitting: true }))

    try {
      await onSubmit(formState.values as T)
    } catch (error) {
      const axiosError = error as AxiosError<ApiErrorResponse>
      const errorMessage = axiosError.response?.data?.message || 
                         (error instanceof Error ? error.message : 'An error occurred')
      
      // Handle validation errors from the server
      if (axiosError.response?.data?.errors) {
        const serverErrors = axiosError.response.data.errors
        setFormState((prev) => ({
          ...prev,
          errors: { 
            ...prev.errors,
            ...Object.entries(serverErrors).reduce((acc, [key, messages]) => ({
              ...acc,
              [key]: messages[0] // Take the first error message for each field
            }), {})
          },
        }))
      }

      toast({
        title: 'Error',
        description: errorMessage,
        variant: 'destructive',
      })
    } finally {
      setFormState((prev) => ({ ...prev, isSubmitting: false }))
    }
  }

  const resetForm = () => {
    setFormState({
      values: defaultValues,
      errors: {},
      touched: {},
      isSubmitting: false,
    })
  }

  return {
    values: formState.values,
    errors: formState.errors,
    touched: formState.touched,
    isSubmitting: formState.isSubmitting,
    setFieldValue,
    setFieldTouched,
    handleSubmit,
    resetForm,
  }
}