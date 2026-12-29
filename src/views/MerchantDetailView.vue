<template>
  <section v-if="product" class="page detail-page">
    <PageHeader title="商家详情" eyebrow="Dianping" back>
      <template #right>
        <button class="link-button" @click="toggleFavorite">{{ user.isFavorite(product.id) ? '已收藏' : '收藏' }}</button>
      </template>
    </PageHeader>

    <article class="detail-hero" :style="{ backgroundImage: `linear-gradient(180deg, rgba(0,0,0,.08), rgba(0,0,0,.72)), url(${product.image})` }">
      <span>{{ product.type }}</span>
      <h1>{{ product.merchant }}</h1>
      <p>{{ product.rank }}</p>
    </article>

    <section class="merchant-panel">
      <div class="score-grid">
        <div>
          <b>{{ product.rating }}</b>
          <span>商户评分</span>
        </div>
        <div>
          <b>{{ product.sales }}</b>
          <span>月售/热度</span>
        </div>
        <div>
          <b>{{ product.distance }}</b>
          <span>距离</span>
        </div>
      </div>
      <p>{{ product.desc }}</p>
      <div class="detail-line">📍 {{ product.address }}</div>
      <div class="detail-line">⏱ {{ product.delivery }}</div>
      <div class="detail-line">🛡 过期自动退 · 随时退 · 平台保障</div>
    </section>

    <section class="detail-tabs">
      <button :class="{ active: tab === 'deal' }" @click="tab = 'deal'">套餐</button>
      <button :class="{ active: tab === 'review' }" @click="tab = 'review'">评价</button>
      <button :class="{ active: tab === 'info' }" @click="tab = 'info'">商家</button>
    </section>

    <section v-if="tab === 'deal'" class="deal-panel">
      <h2>{{ product.name }}</h2>
      <p>{{ product.desc }}</p>
      <div class="deal-coupon">
        <span>{{ product.tag }}</span>
        <b>¥{{ product.price.toFixed(2) }}</b>
        <del>¥{{ product.originalPrice }}</del>
      </div>
      <ul>
        <li>支持线上购买后到店核销或等待配送。</li>
        <li>提交订单后可在订单中心查看状态。</li>
        <li>模拟真实美团点评的购物车、订单、评价流程。</li>
      </ul>
    </section>

    <section v-else-if="tab === 'review'" class="review-list">
      <article v-for="review in reviews" :key="review.content">
        <strong>{{ review.user }}</strong>
        <span>{{ '★'.repeat(review.rating) }}</span>
        <p>{{ review.content }}</p>
      </article>
      <div class="review-editor">
        <select v-model="reviewRating">
          <option :value="5">5 星</option>
          <option :value="4">4 星</option>
          <option :value="3">3 星</option>
        </select>
        <input v-model="reviewText" placeholder="写一条模拟点评" />
        <button class="primary-button" @click="submitReview">发布</button>
      </div>
    </section>

    <section v-else class="merchant-panel">
      <h2>商家信息</h2>
      <p>营业时间：10:00-22:30</p>
      <p>联系电话：027-8888-6666</p>
      <p>服务能力：团购核销、外卖配送、电子票、预约到店、售后退款。</p>
      <div class="map-box">{{ product.address }}</div>
    </section>

    <aside class="detail-actions">
      <button class="ghost-button" @click="addToCart">加入购物车</button>
      <button class="primary-button" @click="buyNow">立即购买</button>
    </aside>
  </section>

  <section v-else class="page">
    <EmptyState title="商家不存在" description="返回首页看看其他推荐" tall>
      <RouterLink class="primary-button" to="/">回首页</RouterLink>
    </EmptyState>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import EmptyState from '../components/EmptyState.vue'
import PageHeader from '../components/PageHeader.vue'
import { products } from '../data'
import { useCartStore } from '../stores/cart'
import { useUiStore } from '../stores/ui'
import { useUserStore } from '../stores/user'

const route = useRoute()
const router = useRouter()
const cart = useCartStore()
const user = useUserStore()
const ui = useUiStore()
const tab = ref('deal')
const reviewText = ref('')
const reviewRating = ref(5)

const product = computed(() => products.find((item) => item.id === Number(route.params.id)))
const reviews = computed(() => product.value ? user.reviewsByProduct(product.value.id) : [])

function addToCart() {
  cart.add(product.value)
  ui.showToast('已加入购物车')
}

function buyNow() {
  cart.add(product.value)
  router.push('/checkout')
}

function toggleFavorite() {
  user.toggleFavorite(product.value.id)
  ui.showToast(user.isFavorite(product.value.id) ? '已收藏商家' : '已取消收藏')
}

function submitReview() {
  if (!reviewText.value.trim()) {
    ui.showToast('请先输入评价内容')
    return
  }
  user.addReview(product.value.id, reviewRating.value, reviewText.value.trim())
  reviewText.value = ''
  ui.showToast('评价发布成功')
}
</script>
