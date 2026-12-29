<template>
  <section class="page cart-page">
    <PageHeader title="购物车" eyebrow="Cart">
      <template #right>
        <button v-if="cart.items.length" class="link-button danger" @click="clearCart">清空</button>
      </template>
    </PageHeader>

    <section v-if="cart.items.length" class="cart-summary">
      <div>
        <b>{{ cart.totalQuantity }}</b>
        <span>购物车商品</span>
      </div>
      <div>
        <b>{{ cart.checkedQuantity }}</b>
        <span>已选数量</span>
      </div>
      <div>
        <b>¥{{ cart.checkedTotal.toFixed(2) }}</b>
        <span>已选金额</span>
      </div>
    </section>

    <div v-if="cart.items.length" class="cart-list">
      <article v-for="item in cart.items" :key="item.id" class="cart-item">
        <input type="checkbox" :checked="item.checked" @change="cart.toggle(item.id)" />
        <img :src="item.image" :alt="item.name" />
        <div class="cart-info" @click="router.push(`/merchant/${item.id}`)">
          <strong>{{ item.name }}</strong>
          <span>{{ item.type }} · {{ item.merchant }}</span>
          <em>{{ item.delivery }}</em>
          <p>¥{{ item.price.toFixed(2) }}</p>
        </div>
        <div class="stepper">
          <button @click="cart.decrease(item.id)">−</button>
          <b>{{ item.quantity }}</b>
          <button @click="cart.add(item)">+</button>
        </div>
      </article>
    </div>

    <EmptyState v-else class="cart-empty" title="购物车还是空的" 
    description="先去挑选附近美食、外卖、电影票或生活服务商品吧" tall>
      <RouterLink class="primary-button empty-action" to="/category">去选商品</RouterLink>
    </EmptyState>

    <aside v-if="cart.items.length" class="checkout-bar">
      <label>
        <input type="checkbox" :checked="cart.isAllChecked" @change="cart.toggleAll" />
        全选
      </label>
      <div>
        <span>已选 {{ cart.checkedQuantity }} 件</span>
        <b>¥{{ cart.checkedTotal.toFixed(2) }}</b>
      </div>
      <button class="primary-button" @click="goCheckout">去结算</button>
    </aside>
  </section>
</template>

<script setup>
import { useRouter } from 'vue-router'
import EmptyState from '../components/EmptyState.vue'
import PageHeader from '../components/PageHeader.vue'
import { useCartStore } from '../stores/cart'
import { useUiStore } from '../stores/ui'

const router = useRouter()
const cart = useCartStore()
const ui = useUiStore()

function clearCart() {
  cart.clear()
  ui.showToast('购物车已清空')
}

function goCheckout() {
  if (!cart.checkedQuantity) {
    ui.showToast('请先选择商品')
    return
  }
  router.push('/checkout')
}
</script>