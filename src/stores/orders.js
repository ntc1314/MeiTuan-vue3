import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'
import { products } from '../data'
import { createOrderId } from '../utils/format'
import { loadStorage, saveStorage } from '../utils/storage'

const defaultOrders = [
  { id: 'MT20260621001', productId: 101, quantity: 1, status: '待使用', amount: 39.9, action: '去核销', createdAt: '2026-06-21 12:08', addressId: 1 },
  { id: 'MT20260620018', productId: 103, quantity: 1, status: '配送中', amount: 24.8, action: '看骑手', createdAt: '2026-06-20 18:24', addressId: 1 },
  { id: 'MT20260618032', productId: 105, quantity: 1, status: '待评价', amount: 32.9, action: '写评价', createdAt: '2026-06-18 20:16', addressId: 2 }
]

export const useOrderStore = defineStore('orders', () => {
  const orders = ref(loadStorage('orders', defaultOrders))

  const enrichedOrders = computed(() =>
    orders.value.map((order) => ({
      ...order,
      product: products.find((item) => item.id === order.productId)
    }))
  )

  function createOrders(items, addressId, note = '') {
    const created = items.map((item, index) => ({
      id: `${createOrderId()}${index}`,
      productId: item.id,
      quantity: item.quantity,
      status: item.type.includes('配送') ? '配送中' : '待使用',
      amount: item.price * item.quantity,
      action: item.type.includes('配送') ? '看配送' : '去核销',
      createdAt: new Date().toLocaleString('zh-CN', { hour12: false }),
      addressId,
      note
    }))
    orders.value.unshift(...created)
    return created
  }

  function getById(id) {
    return enrichedOrders.value.find((item) => item.id === id)
  }

  function updateStatus(id, status) {
    const order = orders.value.find((item) => item.id === id)
    if (!order) return
    order.status = status
    order.action = status === '待评价' ? '写评价' : status === '已完成' ? '再次购买' : '查看详情'
  }

  function filterBy(status) {
    if (status === '全部') return enrichedOrders.value
    return enrichedOrders.value.filter((item) => item.status === status)
  }

  watch(orders, (value) => saveStorage('orders', value), { deep: true })

  return { orders, enrichedOrders, createOrders, getById, updateStatus, filterBy }
})
