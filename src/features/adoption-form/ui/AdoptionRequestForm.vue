<script setup lang="ts">
import { useForm } from 'vee-validate'
import { useAdoptionStore } from '@/entities/adoption'
import { BaseButton, BaseInput } from '@/shared/ui'
import { adoptionApplicationSchema } from '../model/adoptionSchema'

interface Props {
  petId: string
  petName: string
}

const props = defineProps<Props>()

const emit = defineEmits<{
  submitted: []
}>()

const adoptionStore = useAdoptionStore()

const { handleSubmit, errors, isSubmitting, defineField, resetForm } = useForm({
  validationSchema: adoptionApplicationSchema,
  initialValues: {
    applicantName: '',
    phone: '',
    comment: '',
  },
})

const [applicantName] = defineField('applicantName')
const [phone] = defineField('phone')
const [comment] = defineField('comment')

const onSubmit = handleSubmit(async (values) => {
  await new Promise((resolve) => setTimeout(resolve, 400))
  adoptionStore.submitApplication({
    petId: props.petId,
    petName: props.petName,
    applicantName: values.applicantName,
    phone: values.phone,
    comment: values.comment,
  })
  resetForm()
  emit('submitted')
})
</script>

<template>
  <form class="adoption-form" novalidate @submit.prevent="onSubmit">
    <BaseInput
      v-model="applicantName"
      label="Ваше ім'я та прізвище"
      placeholder="Олександр Сапіга"
      :error="errors.applicantName"
    />

    <BaseInput
      v-model="phone"
      type="tel"
      label="Контактний телефон"
      placeholder="+380 99 123 45 67"
      :error="errors.phone"
    />

    <BaseInput
      v-model="comment"
      label="Умови утримання та досвід"
      placeholder="Квартира або будинок, чи мали раніше собак..."
      :error="errors.comment"
    />

    <div class="adoption-form__actions">
      <BaseButton type="submit" variant="primary" :loading="isSubmitting">
        Подати заявку на усиновлення
      </BaseButton>
    </div>
  </form>
</template>

<style scoped lang="scss">
.adoption-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;

  &__actions {
    display: flex;
    justify-content: flex-end;
    margin-top: 0.25rem;
  }
}
</style>
