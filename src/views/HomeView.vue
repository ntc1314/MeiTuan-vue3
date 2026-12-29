<template>
  <section class="page">
    <header class="topbar">
      <div>
        <p class="eyebrow">武汉 · 武汉学院</p>
        <h1>美团点评生活</h1>
      </div>
      <button class="round-button" title="消息">🔔</button>
    </header>

    <SearchBox v-model="keyword" placeholder="搜索外卖、团购、酒店、电影、点评" />

    <article class="hero" :style="{ backgroundImage: `linear-gradient(90deg, rgba(0,0,0,.68), rgba(0,0,0,.1)), 
    url(${currentBanner.image})` }">
      <p>本地生活服务平台</p>
      <h2>{{ currentBanner.title }}</h2>
      <span>{{ currentBanner.desc }}</span>
    </article>

    <section class="category-grid" aria-label="美团频道">
      <RouterLink v-for="item in categories" :key="item.id" class="category-entry" :to="`/category/${item.id}`">
        <span :style="{ backgroundColor: item.color }">{{ item.icon }}</span>
        <b>{{ item.name }}</b>
        <small>{{ item.slogan }}</small>
      </RouterLink>
    </section>

    <section class="quick-deals" aria-label="真实美团点评入口">
      <button v-for="item in quickActions" :key="item.name" @click="ui.showToast(`${item.name}已领取模拟权益`)">
        <b>{{ item.name }}</b>
        <span>{{ item.value }}</span>
      </button>
    </section>

    <section class="section-head">
      <div>
        <p class="eyebrow">Dianping</p>
        <h2>点评高分榜</h2>
      </div>
      <RouterLink class="link-button" to="/category">全部</RouterLink>
    </section>

    <article class="rank-card">
      <RouterLink v-for="(item, index) in rankingProducts" :key="item.id" :to="`/merchant/${item.id}`">
        <strong>{{ index + 1 }}</strong>
        <span>{{ item.merchant }}</span>
        <b>{{ item.rating }} 分</b>
      </RouterLink>
    </article>

    <section class="section-head">
      <div>
        <p class="eyebrow">Nearby</p>
        <h2>{{ keyword ? '搜索结果' : '附近推荐' }}</h2>
      </div>
      <RouterLink class="link-button" to="/category">筛选</RouterLink>
    </section>

    <ProductCard v-for="item in shownProducts" :key="item.id" :product="item" :cart-count="cart.countById(item.id)" @add="addToCart" />

    <section class="feature-notes">
      <h2>项目亮点</h2>
      <p v-for="item in realFeatureNotes" :key="item">{{ item }}</p>
    </section>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import ProductCard from '../components/ProductCard.vue'
import SearchBox from '../components/SearchBox.vue'
import { banners, categories, products, quickActions, realFeatureNotes } from '../data'
import { useCartStore } from '../stores/cart'
import { useUiStore } from '../stores/ui'

const keyword = ref('')
const cart = useCartStore()
const ui = useUiStore()

const currentBanner = computed(() => banners[new Date().getDay() % banners.length])
const featuredProducts = computed(() => [...products].sort((a, b) => b.sales - a.sales).slice(0, 5))
const rankingProducts = computed(() => [...products].sort((a, b) => b.rating - a.rating || b.sales - a.sales).slice(0, 4))

const shownProducts = computed(() => {
  const text = keyword.value.trim().toLowerCase()
  if (!text) return featuredProducts.value
  return products.filter((item) => `${item.name} ${item.merchant} 
  ${item.desc} ${item.rank}`.toLowerCase().includes(text)).slice(0, 6)
})

function addToCart(product) {
  cart.add(product)
  ui.showToast('已加入购物车')
}
</script>
