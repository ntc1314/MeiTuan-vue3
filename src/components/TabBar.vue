<template>
  <nav class="tabbar">
    <RouterLink
      v-for="item in tabs"
      :key="item.to"
      :to="item.to"
      :class="{ 'is-active': isActive(item.to) }"
    >
      <span>{{ item.icon }}</span>
      {{ item.label }}
      <i v-if="item.label === '购物车' && cart.totalQuantity">{{ cart.totalQuantity }}</i>
    </RouterLink>
  </nav>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { useCartStore } from '../stores/cart'

const cart = useCartStore()
const route = useRoute()
const tabs = [
  { to: '/', icon: '🏠', label: '首页' },
  { to: '/category', icon: '🧭', label: '分类' },
  { to: '/cart', icon: '🛒', label: '购物车' },
  { to: '/orders', icon: '📋', label: '订单' },
  { to: '/profile', icon: '👤', label: '个人中心' }
]

function isActive(path) {
  if (path === '/') {
    return route.path === '/'
  }
  return route.path === path || route.path.startsWith(`${path}/`)
}
</script>