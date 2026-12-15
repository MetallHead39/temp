import { toTypedSchema } from '@vee-validate/zod'
import { z } from 'zod'

export const adoptionApplicationZodSchema = z.object({
  applicantName: z
    .string({ required_error: "Вкажіть ваше ім'я" })
    .min(2, "Ім'я має містити щонайменше 2 символи"),
  phone: z
    .string({ required_error: 'Вкажіть номер телефону' })
    .regex(/^\+?[0-9\s\-()]{10,16}$/, 'Введіть коректний номер телефону (+380...)'),
  comment: z
    .string({ required_error: 'Додайте короткий коментар' })
    .min(10, 'Опишіть умови утримання (мінімум 10 символів)'),
})

export const adoptionApplicationSchema = toTypedSchema(adoptionApplicationZodSchema)
