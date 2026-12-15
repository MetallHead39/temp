import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import type { Breed } from '@/entities/breed'
import { useDebouncedRef } from '@/shared/lib'

export type BreedSortOption = 'name-asc' | 'name-desc' | 'life-desc'

export function useBreedQuerySync(breedsGetter: () => Breed[]) {
  const route = useRoute()
  const router = useRouter()

  const search = ref(typeof route.query.q === 'string' ? route.query.q : '')
  const selectedGroup = ref(typeof route.query.group === 'string' ? route.query.group : '')
  const sortBy = ref<BreedSortOption>(
    (route.query.sort as BreedSortOption) || 'name-asc',
  )
  const page = ref(Number(route.query.page) > 0 ? Number(route.query.page) : 1)

  const debouncedSearch = useDebouncedRef(search, 300)

  // Sync URL query params -> local state (supports browser Back/Forward)
  watch(
    () => route.query,
    (query) => {
      search.value = typeof query.q === 'string' ? query.q : ''
      selectedGroup.value = typeof query.group === 'string' ? query.group : ''
      sortBy.value = (query.sort as BreedSortOption) || 'name-asc'
      page.value = Number(query.page) > 0 ? Number(query.page) : 1
    },
  )

  // Sync local state -> URL query params
  watch([debouncedSearch, selectedGroup, sortBy, page], ([q, group, sort, currentPage]) => {
    const nextQuery: Record<string, string> = {}
    if (q.trim()) nextQuery.q = q.trim()
    if (group) nextQuery.group = group
    if (sort !== 'name-asc') nextQuery.sort = sort
    if (currentPage > 1) nextQuery.page = String(currentPage)

    router.replace({ query: nextQuery })
  })

  const filteredAndSortedBreeds = computed<Breed[]>(() => {
    const queryLower = debouncedSearch.value.trim().toLowerCase()
    let list = [...breedsGetter()]

    if (queryLower) {
      list = list.filter(
        (b) =>
          b.name.toLowerCase().includes(queryLower) ||
          b.description.toLowerCase().includes(queryLower),
      )
    }

    if (selectedGroup.value) {
      list = list.filter((b) => b.groupId === selectedGroup.value)
    }

    list.sort((a, b) => {
      if (sortBy.value === 'name-desc') return b.name.localeCompare(a.name)
      if (sortBy.value === 'life-desc') return b.lifeSpanMax - a.lifeSpanMax
      return a.name.localeCompare(b.name)
    })

    return list
  })

  function resetFilters(): void {
    search.value = ''
    selectedGroup.value = ''
    sortBy.value = 'name-asc'
    page.value = 1
  }

  return {
    search,
    selectedGroup,
    sortBy,
    page,
    filteredAndSortedBreeds,
    resetFilters,
  }
}
