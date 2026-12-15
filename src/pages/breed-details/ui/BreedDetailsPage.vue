<script setup lang="ts">
import { onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useBreedDetails } from '@/entities/breed'
import { FavoriteButton } from '@/features/toggle-favorite'
import { AsyncStateWrapper, BaseButton } from '@/shared/ui'

const route = useRoute()
const router = useRouter()
const { breed, loading, error, loadBreed } = useBreedDetails()

const breedId = String(route.params.id ?? '')

onMounted(() => {
  if (breedId) {
    loadBreed(breedId)
  }
})
</script>

<template>
  <div class="details-page">
    <BaseButton variant="ghost" size="sm" @click="router.back()">
      ← Назад до каталогу
    </BaseButton>

    <AsyncStateWrapper
      :loading="loading"
      :error="error"
      :is-empty="!breed"
      @retry="loadBreed(breedId)"
    >
      <article v-if="breed" class="details-card">
        <div class="details-card__top">
          <h1>{{ breed.name }}</h1>
          <FavoriteButton :breed-id="breed.id" />
        </div>

        <p class="details-card__desc">{{ breed.description }}</p>

        <dl class="details-card__specs">
          <div>
            <dt>Тривалість життя</dt>
            <dd>{{ breed.lifeSpanMin }} – {{ breed.lifeSpanMax }} років</dd>
          </div>
          <div>
            <dt>Вага самців</dt>
            <dd>{{ breed.maleWeightRange }}</dd>
          </div>
          <div>
            <dt>Вага самиць</dt>
            <dd>{{ breed.femaleWeightRange }}</dd>
          </div>
          <div>
            <dt>Гіпоалергенність</dt>
            <dd>{{ breed.hypoallergenic ? 'Так' : 'Ні' }}</dd>
          </div>
        </dl>
      </article>
    </AsyncStateWrapper>
  </div>
</template>

<style scoped lang="scss">
.details-page {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;
}

.details-card {
  width: 100%;
  padding: 1.75rem;
  border-radius: $radius-lg;
  border: 1px solid var(--color-border);
  background: var(--color-surface);

  &__top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
  }

  &__desc {
    line-height: 1.65;
    color: var(--color-text-muted);
  }

  &__specs {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 1rem;
    margin-top: 1.5rem;
    padding-top: 1.25rem;
    border-top: 1px solid var(--color-border);

    dt {
      font-size: 0.8rem;
      color: var(--color-text-muted);
    }

    dd {
      margin: 0.2rem 0 0;
      font-weight: 700;
      font-size: 1.05rem;
    }
  }
}
</style>
