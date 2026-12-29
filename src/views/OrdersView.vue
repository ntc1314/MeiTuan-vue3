<template>
  <section class="page">
    <PageHeader title="我的订单" eyebrow="Orders">
      <template #right>
        <span>{{ visibleOrders.length }} 单</span>
      </template>
    </PageHeader>

    <div class="chips order-tabs">
      <button v-for="item in orderTabs" :key="item" :class="{ active: orderFilter === item }" @click="orderFilter = item">
        {{ item }}
      </button>
    </div>

    <article v-for="order in visibleOrders" :key="order.id" class="order-card" @click="router.push(`/orders/${order.id}`)">
      <div class="order-head">
        <strong>{{ order.product.merchant }}</strong>
        <span>{{ order.status }}</span>
      </div>
      <div class="order-body">
        <img :src="order.product.image" :alt="order.product.name" />
        <div>
          <b>{{ order.product.name }}</b>
          <p>{{ order.product.type }} · {{ order.product.delivery }}</p>
          <em>订单号 {{ order.id }}</em>
        </div>
      </div>
      <div class="order-foot">
        <span>实付 ¥{{ order.amount.toFixed(2) }}</span>
        <button @click.stop="handleAction(order)">{{ order.action }}</button>
      </div>
    </article>

    <EmptyState v-if="visibleOrders.length === 0" title="当前分类没有订单" description="下单后可在这里查看配送、核销、评价和退款状态" tall />
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import EmptyState from '../components/EmptyState.vue'
import PageHeader from '../components/PageHeader.vue'
import { orderTabs } from '../data'
import { useOrderStore } from '../stores/orders'
import { useUiStore } from '../stores/ui'

const router = useRouter()
const orderStore = useOrderStore()
const ui = useUiStore()
const orderFilter = ref('全部')

const visibleOrders = computed(() => orderStore.filterBy(orderFilter.value))

function handleAction(order) {
  if (order.status === '配送中') {
    orderStore.updateStatus(order.id, '待评价')
    ui.showToast('配送已完成，等待评价')
    return
  }
  if (order.status === '待使用') {
    orderStore.updateStatus(order.id, '待评价')
    ui.showToast('核销成功，欢迎评价')
    return
  }
  router.push(`/orders/${order.id}`)
}
</script>
