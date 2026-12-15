import { ref } from 'vue'
import type { NormalizedApiError } from '@/shared/api'
import { breedRepository } from '../api/breedRepository'
import type { Breed } from './types'
import { useBreedsStore } from './useBreedsStore'

export function useBreedDetails() {
  const breedsStore = useBreedsStore()
  const breed = ref<Breed | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function loadBreed(id: string): Promise<void> {
    error.value = null

    const cached = breedsStore.breeds.find((item) => item.id === id)
    if (cached) {
      breed.value = cached
      loading.value = false
      return
    }

    loading.value = true
    try {
      breed.value = await breedRepository.getBreedById(id)
    } catch (err) {
      const apiError = err as NormalizedApiError
      error.value = apiError.message || 'Не вдалося завантажити деталі породи.'
    } finally {
      loading.value = false
    }
  }

  return {
    breed,
    loading,
    error,
    loadBreed,
  }
}
