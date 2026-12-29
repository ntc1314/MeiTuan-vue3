<template>
  <section class="page profile-page">
    <div class="profile-title">个人中心</div>
    <RouterLink class="profile-hero editable" to="/profile/settings">
      <div class="avatar profile-avatar">
        <img v-if="user.profile.avatarImage" :src="user.profile.avatarImage" 
        alt="用户头像" />
        <span v-else>{{ user.profile.avatar }}</span>
      </div>
      <div class="profile-main">
        <h1>{{ user.profile.name }}</h1>
        <p>{{ user.profile.level }}</p>
        <small>{{ user.profile.signature }}</small>
      </div>
      <span class="profile-edit-hint">个人资料 ›</span>
    </RouterLink>

    <section class="stats-grid">
      <RouterLink to="/orders">
        <b>{{ orderStats.unused }}</b>
        <span>待使用</span>
      </RouterLink>
      <RouterLink to="/category">
        <b>{{ user.favorites.length }}</b>
        <span>收藏</span>
      </RouterLink>
      <button @click="ui.showToast('已领取 6 张模拟优惠券')">
        <b>6</b>
        <span>优惠券</span>
      </button>
    </section>

    <section class="vip-panel">
      <div>
        <p class="eyebrow">Member</p>
        <h2>校园生活会员</h2>
        <span>外卖红包、酒店立减、电影优惠、闪购免配送权益集中管理</span>
      </div>
      <button @click="ui.showToast('会员续费功能已模拟')">续费</button>
    </section>

    <section class="preference-panel" v-if="selectedPreferences.length">
      <div class="section-head compact">
        <div>
          <p class="eyebrow">Preference</p>
          <h2>我的推荐偏好</h2>
        </div>
        <RouterLink class="link-button" to="/profile/settings">调整</RouterLink>
      </div>
      <div class="preference-tags">
        <RouterLink v-for="item in selectedPreferences" :key="item.id" :to="`/category/${item.id}`">
          <span :style="{ background: item.color }">{{ item.icon }}</span>
          <b>{{ item.name }}</b>
        </RouterLink>
      </div>
    </section>

    <section class="favorite-panel" v-if="favoriteProducts.length">
      <div class="section-head compact">
        <div>
          <p class="eyebrow">Favorite</p>
          <h2>我的收藏</h2>
        </div>
      </div>
      <RouterLink v-for="item in favoriteProducts" :key="item.id" :to="`/merchant/${item.id}`">
        <img :src="item.image" :alt="item.name" />
        <span>{{ item.merchant }}</span>
        <b>{{ item.rating }} 分</b>
      </RouterLink>
    </section>

    <section class="service-list">
      <h2>常用服务</h2>
      <button v-for="item in services" :key="item" @click="handleService(item)">
        <span>{{ item }}</span>
        <b>›</b>
      </button>
    </section>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { categories, products, services } from '../data'
import { useOrderStore } from '../stores/orders'
import { useUiStore } from '../stores/ui'
import { useUserStore } from '../stores/user'

const router = useRouter()
const user = useUserStore()
const orders = useOrderStore()
const ui = useUiStore()

const orderStats = computed(() => ({
  unused: orders.enrichedOrders.filter((item) => item.status === '待使用').length
}))
const favoriteProducts = computed(() => products.filter((item) => user.favorites.includes(item.id)))
const selectedPreferences = computed(() => categories.filter((item) => user.profile.preferences.includes(item.id)))

function handleService(item) {
  if (item.includes('地址')) {
    router.push('/addresses')
    return
  }
  if (item.includes('订单') || item.includes('使用') || item.includes('评价') || item.includes('售后')) {
    router.push('/orders')
    return
  }
  ui.showToast(`${item}功能已模拟`)
}
</script>

