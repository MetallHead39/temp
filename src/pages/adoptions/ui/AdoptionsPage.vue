<script setup lang="ts">
import { ref } from 'vue'
import { useAdoptionStore, type PetListing } from '@/entities/adoption'
import { AdoptionRequestForm } from '@/features/adoption-form'
import { BaseButton, BaseModal } from '@/shared/ui'

const adoptionStore = useAdoptionStore()
const selectedPet = ref<PetListing | null>(null)
const toastMessage = ref<string | null>(null)

function onApplicationSubmitted(): void {
  selectedPet.value = null
  toastMessage.value = 'Заявку успішно подано та збережено в localStorage!'
  setTimeout(() => {
    toastMessage.value = null
  }, 3500)
}
</script>

<template>
  <div class="adoptions-page">
    <div v-if="toastMessage" class="adoptions-page__toast" role="status">
      {{ toastMessage }}
    </div>

    <section>
      <h1>Тварини, які шукають дім</h1>
      <p class="adoptions-page__muted">
        Client-owned CRUD сутність у Pinia з persistence. Додайте форму створення оголошення в задачі Андрія Федчака.
      </p>

      <div class="adoptions-page__grid">
        <article v-for="pet in adoptionStore.listings" :key="pet.id" class="pet-card">
          <h3>{{ pet.petName }} ({{ pet.breedName }})</h3>
          <p class="adoptions-page__muted">{{ pet.city }} · Вік: {{ pet.ageYears }} р.</p>
          <p>{{ pet.description }}</p>
          <BaseButton size="sm" @click="selectedPet = pet">
            Подати заявку
          </BaseButton>
        </article>
      </div>
    </section>

    <section v-if="adoptionStore.applications.length > 0">
      <h2>Мої заявки на усиновлення ({{ adoptionStore.applications.length }})</h2>
      <div class="adoptions-page__grid">
        <article v-for="app in adoptionStore.applications" :key="app.id" class="pet-card">
          <strong>{{ app.petName }}</strong> — заявник: {{ app.applicantName }} ({{ app.phone }})
          <p class="adoptions-page__muted">{{ app.comment }}</p>
          <BaseButton size="sm" variant="danger" @click="adoptionStore.cancelApplication(app.id)">
            Скасувати заявку
          </BaseButton>
        </article>
      </div>
    </section>

    <BaseModal
      :open="Boolean(selectedPet)"
      :title="`Заявка на усиновлення: ${selectedPet?.petName ?? ''}`"
      @close="selectedPet = null"
    >
      <AdoptionRequestForm
        v-if="selectedPet"
        :pet-id="selectedPet.id"
        :pet-name="selectedPet.petName"
        @submitted="onApplicationSubmitted"
      />
    </BaseModal>
  </div>
</template>

<style scoped lang="scss">
.adoptions-page {
  display: flex;
  flex-direction: column;
  gap: 2rem;

  &__muted {
    color: var(--color-text-muted);
  }

  &__toast {
    padding: 0.85rem 1.1rem;
    border-radius: $radius-md;
    background: #059669;
    color: #ffffff;
    font-weight: 600;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 1rem;
    margin-top: 1rem;
  }
}

.pet-card {
  padding: 1.25rem;
  border-radius: $radius-lg;
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
</style>
