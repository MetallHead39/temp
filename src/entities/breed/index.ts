// Public API of entities/breed (DTO types are intentionally NOT exported)
export type { Breed, BreedGroup, PaginatedBreeds } from './model/types'
export { breedRepository } from './api/breedRepository'
export { useBreedsStore } from './model/useBreedsStore'
export { useBreedDetails } from './model/useBreedDetails'
export { default as BreedCard } from './ui/BreedCard.vue'
