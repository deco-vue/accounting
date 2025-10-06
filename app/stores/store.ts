// stores/store.ts
import { defineStore } from 'pinia'

export const useStore = defineStore('main', () => {
  const barCollapse = ref<boolean>(true)

  return {
    barCollapse
  }
})
