import type { PiniaPluginContext } from 'pinia'

declare module 'pinia' {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  export interface DefineStoreOptionsBase<S, Store> {
    persist?: {
      key?: string
      paths?: string[]
    }
  }
}

export function piniaPersistPlugin({ store, options }: PiniaPluginContext): void {
  if (!options.persist) return

  const storageKey = options.persist.key || `pet-adoption:${store.$id}`
  const raw = localStorage.getItem(storageKey)

  if (raw) {
    try {
      const parsed = JSON.parse(raw) as Record<string, unknown>
      store.$patch((state) => {
        for (const [key, value] of Object.entries(parsed)) {
          if (key in state) {
            state[key] = value
          }
        }
      })
    } catch {
      localStorage.removeItem(storageKey)
    }
  }

  store.$subscribe((_mutation, state) => {
    const paths = options.persist?.paths
    if (!paths || paths.length === 0) {
      localStorage.setItem(storageKey, JSON.stringify(state))
      return
    }

    const subset: Record<string, unknown> = {}
    for (const path of paths) {
      subset[path] = state[path]
    }
    localStorage.setItem(storageKey, JSON.stringify(subset))
  })
}
