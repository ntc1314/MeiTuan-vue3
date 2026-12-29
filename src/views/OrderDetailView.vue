<template>
  <section v-if="order" class="page">
    <PageHeader title="订单详情" eyebrow="Order" back />

    <section class="order-status-panel">
      <p class="eyebrow">{{ order.status }}</p>
      <h1>{{ statusTitle }}</h1>
      <span>{{ statusDesc }}</span>
    </section>

    <article class="order-card detail-order-card">
      <div class="order-head">
        <strong>{{ order.product.merchant }}</strong>
        <span>{{ order.status }}</span>
      </div>
      <div class="order-body">
        <img :src="order.product.image" :alt="order.product.name" />
        <div>
          <b>{{ order.product.name }}</b>
          <p>{{ order.product.type }} · {{ order.product.delivery }}</p>
          <em>{{ order.product.address }}</em>
        </div>
      </div>
      <div class="order-foot">
        <span>数量 ×{{ order.quantity }}</span>
        <b>实付 ¥{{ order.amount.toFixed(2) }}</b>
      </div>
    </article>

    <section class="timeline-panel">
      <h2>订单进度</h2>
      <div v-for="item in timeline" :key="item.title">
        <b>{{ item.title }}</b>
        <span>{{ item.desc }}</span>
      </div>
    </section>

    <section class="form-panel" v-if="order.status === '待评价'">
      <label>
        评价内容
        <input v-model="reviewText" placeholder="写下这次体验" />
      </label>
      <button class="primary-button" @click="submitReview">提交评价</button>
    </section>

    <section class="summary-panel">
      <div><span>订单号</span><b>{{ order.id }}</b></div>
      <div><span>下单时间</span><b>{{ order.createdAt }}</b></div>
      <div><span>备注</span><b>{{ order.note || '无' }}</b></div>
    </section>
  </section>

  <section v-else class="page">
    <EmptyState title="订单不存在" description="返回订单列表重新查看" tall>
      <RouterLink class="primary-button" to="/orders">订单列表</RouterLink>
    </EmptyState>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import EmptyState from '../components/EmptyState.vue'
import PageHeader from '../components/PageHeader.vue'
import { useOrderStore } from '../stores/orders'
import { useUiStore } from '../stores/ui'
import { useUserStore } from '../stores/user'

const route = useRoute()
const orders = useOrderStore()
const user = useUserStore()
const ui = useUiStore()
const reviewText = ref('')

const order = computed(() => orders.getById(route.params.id))
const statusTitle = computed(() => {
  if (!order.value) return ''
  const map = { 配送中: '骑手正在赶来', 待使用: '券码已生成', 待评价: '体验完成，等待评价', 已完成: '订单已完成' }
  return map[order.value.status] || '订单处理中'
})
const statusDesc = computed(() => order.value?.product.delivery || '')
const timeline = computed(() => [
  { title: '已提交订单', desc: order.value?.createdAt || '' },
  { title: order.value?.status || '处理中', desc: order.value?.product.delivery || '' },
  { title: '平台保障', desc: '支持售后、退款、发票和客服咨询。' }
])

function submitReview() {
  if (!reviewText.value.trim()) {
    ui.showToast('请输入评价内容')
    return
  }
  user.addReview(order.value.product.id, 5, reviewText.value.trim())
  orders.updateStatus(order.value.id, '已完成')
  reviewText.value = ''
  ui.showToast('评价成功，订单已完成')
}
</script>
