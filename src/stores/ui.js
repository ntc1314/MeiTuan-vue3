import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUiStore = defineStore('ui', () => {
  const toast = ref('')
  let timer = null

  function showToast(message) {
    toast.value = message
    window.clearTimeout(timer)
    timer = window.setTimeout(() => {
      toast.value = ''
    }, 1600)
  }

  return { toast, showToast }
})
