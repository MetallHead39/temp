<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { BreedCard, useBreedsStore } from '@/entities/breed'
import { FavoriteButton } from '@/features/toggle-favorite'
import { BaseButton } from '@/shared/ui'

const router = useRouter()
const store = useBreedsStore()

const favoriteBreeds = computed(() =>
  store.breeds.filter((b) => store.favoriteIds.includes(b.id)),
)

onMounted(() => {
  if (store.breeds.length === 0) {
    store.fetchBreeds(1)
  }
})
</script>

<template>
  <div class="favorites-page">
    <h1>Обрані породи ({{ store.favoritesCount }})</h1>

    <div v-if="favoriteBreeds.length === 0" class="favorites-page__empty">
      <p>У вас поки немає збережених порід.</p>
      <BaseButton size="sm" @click="router.push('/')">Перейти до каталогу</BaseButton>
    </div>

    <div v-else class="favorites-page__grid">
      <BreedCard
        v-for="breed in favoriteBreeds"
        :key="breed.id"
        :breed="breed"
        @select="router.push(`/breeds/${$event}`)"
      >
        <template #favorite>
          <FavoriteButton :breed-id="breed.id" />
        </template>
      </BreedCard>
    </div>
  </div>
</template>

<style scoped lang="scss">
.favorites-page {
  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
    gap: 1rem;
    margin-top: 1rem;
  }

  &__empty {
    padding: 2rem;
    border: 1px dashed var(--color-border);
    border-radius: $radius-lg;
    text-align: center;
  }
}
</style>
