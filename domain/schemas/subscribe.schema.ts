import { z } from 'zod'

export function createSubscribeSchema(t: (key: string) => string) {
  return z.object({
    email: z.string().email(t('FOOTER_FORM_EMAIL_INVALID')),
    agreed: z.boolean().refine(val => val === true, {
      message: t('FOOTER_FORM_AGREE_REQUIRED')
    })
  })
}

export const subscribeSchema = createSubscribeSchema((key) => key)

export type SubscribeFormValues = z.infer<typeof subscribeSchema>
