import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'
import { products } from '../data'
import { loadStorage, saveStorage } from '../utils/storage'

export const useCartStore = defineStore('cart', () => {
  const lines = ref(loadStorage('cart', []))

  const items = computed(() =>
    lines.value
      .map((line) => ({
        ...products.find((product) => product.id === line.id),
        quantity: line.quantity,
        checked: line.checked
      }))
      .filter((item) => item.id)
  )

  const totalQuantity = computed(() => lines.value.reduce((sum, item) => sum + item.quantity, 0))
  const checkedItems = computed(() => items.value.filter((item) => item.checked))
  const checkedQuantity = computed(() => checkedItems.value.reduce((sum, item) => sum + item.quantity, 0))
  const checkedTotal = computed(() => checkedItems.value.reduce((sum, item) => sum + item.price * item.quantity, 0))
  const isAllChecked = computed(() => lines.value.length > 0 && lines.value.every((item) => item.checked))

  function add(product, quantity = 1) {
    const line = lines.value.find((item) => item.id === product.id)
    if (line) {
      line.quantity += quantity
      line.checked = true
    } else {
      lines.value.push({ id: product.id, quantity, checked: true })
    }
  }

  function decrease(id) {
    const line = lines.value.find((item) => item.id === id)
    if (!line) return
    if (line.quantity <= 1) {
      remove(id)
    } else {
      line.quantity -= 1
    }
  }

  function remove(id) {
    lines.value = lines.value.filter((item) => item.id !== id)
  }

  function toggle(id) {
    const line = lines.value.find((item) => item.id === id)
    if (line) line.checked = !line.checked
  }

  function toggleAll() {
    const target = !isAllChecked.value
    lines.value.forEach((item) => {
      item.checked = target
    })
  }

  function clearChecked() {
    lines.value = lines.value.filter((item) => !item.checked)
  }

  function clear() {
    lines.value = []
  }

  function countById(id) {
    return lines.value.find((item) => item.id === id)?.quantity || 0
  }

  watch(lines, (value) => saveStorage('cart', value), { deep: true })

  return {
    lines,
    items,
    checkedItems,
    totalQuantity,
    checkedQuantity,
    checkedTotal,
    isAllChecked,
    add,
    decrease,
    remove,
    toggle,
    toggleAll,
    clearChecked,
    clear,
    countById
  }
})
