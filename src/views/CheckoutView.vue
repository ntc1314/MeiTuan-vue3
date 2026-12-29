<template>
  <section class="page">
    <PageHeader title="确认订单" eyebrow="Checkout" back />

    <EmptyState v-if="!cart.checkedItems.length" title="没有待结算商品" description="请先从购物车中选择商品" tall>
      <RouterLink class="primary-button" to="/cart">返回购物车</RouterLink>
    </EmptyState>

    <template v-else>
      <section class="address-card" @click="router.push('/addresses')">
        <div>
          <p class="eyebrow">收货/核销信息</p>
          <h2>{{ selectedAddress.name }} {{ selectedAddress.phone }}</h2>
          <span>{{ selectedAddress.detail }}</span>
        </div>
        <b>›</b>
      </section>

      <section class="checkout-list">
        <article v-for="item in cart.checkedItems" :key="item.id" class="checkout-item">
          <img :src="item.image" :alt="item.name" />
          <div>
            <strong>{{ item.merchant }}</strong>
            <span>{{ item.name }}</span>
            <em>{{ item.type }} · {{ item.delivery }}</em>
          </div>
          <b>×{{ item.quantity }}</b>
          <p>¥{{ (item.price * item.quantity).toFixed(2) }}</p>
        </article>
      </section>

      <section class="form-panel">
        <label>
          订单备注
          <input v-model="note" placeholder="例如：少糖、无接触配送、尽快送达" />
        </label>
        <label>
          支付方式
          <select v-model="payMethod">
            <option>美团支付</option>
            <option>微信支付</option>
            <option>支付宝</option>
          </select>
        </label>
      </section>

      <section class="summary-panel">
        <div><span>商品金额</span><b>¥{{ cart.checkedTotal.toFixed(2) }}</b></div>
        <div><span>平台优惠</span><b>-¥{{ discount.toFixed(2) }}</b></div>
        <div><span>配送/服务费</span><b>¥{{ serviceFee.toFixed(2) }}</b></div>
        <div class="total"><span>实付款</span><b>¥{{ payable.toFixed(2) }}</b></div>
      </section>

      <button class="submit-order" @click="submitOrder">提交订单 · ¥{{ payable.toFixed(2) }}</button>
    </template>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import EmptyState from '../components/EmptyState.vue'
import PageHeader from '../components/PageHeader.vue'
import { useCartStore } from '../stores/cart'
import { useOrderStore } from '../stores/orders'
import { useUiStore } from '../stores/ui'
import { useUserStore } from '../stores/user'

const router = useRouter()
const cart = useCartStore()
const orders = useOrderStore()
const user = useUserStore()
const ui = useUiStore()
const note = ref('')
const payMethod = ref('美团支付')

const selectedAddress = computed(() => user.defaultAddress)
const discount = computed(() => (cart.checkedTotal >= 60 ? 12 : cart.checkedTotal >= 30 ? 5 : 0))
const serviceFee = computed(() => cart.checkedItems.some((item) => item.type.includes('配送')) ? 2 : 0)
const payable = computed(() => Math.max(0, cart.checkedTotal - discount.value + serviceFee.value))

function submitOrder() {
  const created = orders.createOrders(cart.checkedItems, selectedAddress.value.id, `${payMethod.value}；${note.value}`)
  cart.clearChecked()
  ui.showToast('下单成功')
  router.push(`/orders/${created[0].id}`)
}
</script>
