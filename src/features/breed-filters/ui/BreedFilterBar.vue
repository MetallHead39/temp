<script setup lang="ts">
import type { BreedGroup } from '@/entities/breed'
import { BaseButton, BaseInput } from '@/shared/ui'
import type { BreedSortOption } from '../model/useBreedQuerySync'

interface Props {
  search: string
  selectedGroup: string
  sortBy: BreedSortOption
  groups: BreedGroup[]
}

defineProps<Props>()

const emit = defineEmits<{
  'update:search': [value: string]
  'update:selectedGroup': [value: string]
  'update:sortBy': [value: BreedSortOption]
  reset: []
}>()
</script>

<template>
  <section class="filter-bar" aria-label="Фільтрація та пошук порід">
    <div class="filter-bar__search">
      <BaseInput
        :model-value="search"
        type="search"
        placeholder="Пошук породи за назвою або описом..."
        @update:model-value="emit('update:search', $event)"
      />
    </div>

    <select
      class="filter-bar__select"
      :value="selectedGroup"
      aria-label="Фільтр за групою порід"
      @change="emit('update:selectedGroup', ($event.target as HTMLSelectElement).value)"
    >
      <option value="">Усі групи порід</option>
      <option v-for="g in groups" :key="g.id" :value="g.id">
        {{ g.name }}
      </option>
    </select>

    <select
      class="filter-bar__select"
      :value="sortBy"
      aria-label="Сортування"
      @change="emit('update:sortBy', ($event.target as HTMLSelectElement).value as BreedSortOption)"
    >
      <option value="name-asc">Назва: А → Я</option>
      <option value="name-desc">Назва: Я → А</option>
      <option value="life-desc">Тривалість життя ↓</option>
    </select>

    <BaseButton variant="ghost" size="sm" @click="emit('reset')">
      Скинути
    </BaseButton>
  </section>
</template>

<style scoped lang="scss">
.filter-bar {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr auto;
  gap: 0.75rem;
  align-items: center;
  padding: 1rem;
  border-radius: $radius-lg;
  border: 1px solid var(--color-border);
  background: var(--color-surface);

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }

  &__select {
    padding: 0.6rem 0.75rem;
    border-radius: $radius-md;
    border: 1px solid var(--color-border);
    background: var(--color-surface);
    color: var(--color-text);
    font-size: 0.92rem;
  }
}
</style>
