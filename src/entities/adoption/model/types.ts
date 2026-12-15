export type ApplicationStatus = 'pending' | 'approved' | 'rejected'

export interface PetListing {
  id: string
  petName: string
  breedName: string
  ageYears: number
  city: string
  description: string
  createdAt: string
}

export interface AdoptionApplication {
  id: string
  petId: string
  petName: string
  applicantName: string
  phone: string
  comment: string
  status: ApplicationStatus
  submittedAt: string
}
