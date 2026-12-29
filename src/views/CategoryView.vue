<template>
  <section class="page">
    <PageHeader title="频道分类" eyebrow="Category">
      <template #right>
        <span>{{ filteredProducts.length }} 个结果</span>
      </template>
    </PageHeader>

    <SearchBox v-model="keyword" placeholder="搜商家、套餐、评价、榜单" />

    <div class="chips">
      <RouterLink :class="{ active: selectedCategory === 'all' }" to="/category">全部</RouterLink>
      <RouterLink v-for="item in categories" :key="item.id" :class="{ active: selectedCategory === item.id }" :to="`/category/${item.id}`">
        {{ item.name }}
      </RouterLink>
    </div>

    <SortBar v-model="sortBy" />

    <ProductCard v-for="item in filteredProducts" :key="item.id" :product="item" :cart-count="cart.countById(item.id)" @add="addToCart" />

    <EmptyState v-if="filteredProducts.length === 0" title="没有找到相关商家" description="换个关键词或频道试试" />
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import EmptyState from '../components/EmptyState.vue'
import PageHeader from '../components/PageHeader.vue'
import ProductCard from '../components/ProductCard.vue'
import SearchBox from '../components/SearchBox.vue'
import SortBar from '../components/SortBar.vue'
import { categories, products } from '../data'
import { useCartStore } from '../stores/cart'
import { useUiStore } from '../stores/ui'

const route = useRoute()
const keyword = ref('')
const sortBy = ref('sales')
const cart = useCartStore()
const ui = useUiStore()

const selectedCategory = computed(() => route.params.categoryId || 'all')
const filteredProducts = computed(() => {
  const normalizedKeyword = keyword.value.trim().toLowerCase()
  const result = products.filter((item) => {
    const inCategory = selectedCategory.value === 'all' || item.category === selectedCategory.value
    const haystack = `${item.name} ${item.merchant} ${item.desc} ${item.rank} ${item.review}`.toLowerCase()
    return inCategory && (!normalizedKeyword || haystack.includes(normalizedKeyword))
  })

  return result.sort((a, b) => {
    if (sortBy.value === 'price') return a.price - b.price
    if (sortBy.value === 'rating') return b.rating - a.rating
    if (sortBy.value === 'distance') return Number.parseFloat(a.distance) - Number.parseFloat(b.distance)
    return b.sales - a.sales
  })
})

function addToCart(product) {
  cart.add(product)
  ui.showToast('已加入购物车')
}
</script>
