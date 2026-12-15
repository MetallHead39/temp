import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { AdoptionApplication, PetListing } from './types'

const INITIAL_PETS: PetListing[] = [
  {
    id: 'pet-1',
    petName: 'Бруно',
    breedName: 'Golden Retriever',
    ageYears: 2,
    city: 'Чернівці',
    description: 'Дружній та активний пес, обожнює прогулянки в парку.',
    createdAt: '2026-12-01',
  },
  {
    id: 'pet-2',
    petName: 'Луна',
    breedName: 'Beagle',
    ageYears: 1,
    city: 'Львів',
    description: 'Вакцинована, привчена до повідця, шукає турботливу родину.',
    createdAt: '2026-12-05',
  },
]

export const useAdoptionStore = defineStore(
  'adoption',
  () => {
    const listings = ref<PetListing[]>(INITIAL_PETS)
    const applications = ref<AdoptionApplication[]>([])

    function addListing(payload: Omit<PetListing, 'id' | 'createdAt'>): PetListing {
      const created: PetListing = {
        ...payload,
        id: `pet-${Date.now()}`,
        createdAt: new Date().toISOString().slice(0, 10),
      }
      listings.value = [created, ...listings.value]
      return created
    }

    function removeListing(id: string): void {
      listings.value = listings.value.filter((item) => item.id !== id)
    }

    function submitApplication(
      payload: Omit<AdoptionApplication, 'id' | 'status' | 'submittedAt'>,
    ): AdoptionApplication {
      const application: AdoptionApplication = {
        ...payload,
        id: `app-${Date.now()}`,
        status: 'pending',
        submittedAt: new Date().toISOString().slice(0, 10),
      }
      applications.value = [application, ...applications.value]
      return application
    }

    function cancelApplication(id: string): void {
      applications.value = applications.value.filter((item) => item.id !== id)
    }

    return {
      listings,
      applications,
      addListing,
      removeListing,
      submitApplication,
      cancelApplication,
    }
  },
  {
    persist: {
      paths: ['listings', 'applications'],
    },
  },
)
