import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { createSubscribeSchema, type SubscribeFormValues } from '~/domain'

export function useSubscribeForm() {
  const { t } = useI18n()

  const isLoading = ref(false)
  const error = ref<string | null>(null)
  const isSuccess = ref(false)

  const form = useForm<SubscribeFormValues>({
    validationSchema: toTypedSchema(createSubscribeSchema(t)),
    initialValues: {
      email: '',
      agreed: false
    }
  })

  const onSubmit = form.handleSubmit(async (values) => {
    isLoading.value = true
    error.value = null

    try {
      // TODO: замінити на реальний API-виклик
      console.log('Subscribe:', values.email)
      isSuccess.value = true
      form.resetForm()
    } catch (e: any) {
      error.value = e.data?.message || e.message || t('FOOTER_FORM_ERROR')
    } finally {
      isLoading.value = false
    }
  })

  return {
    form,
    isLoading: readonly(isLoading),
    error: readonly(error),
    isSuccess: readonly(isSuccess),
    onSubmit
  }
}
