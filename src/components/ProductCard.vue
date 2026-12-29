<template>
  <article class="product-card" @click="goDetail">
    <img :src="product.image" :alt="product.name" />
    <div class="product-body">
      <div class="product-title">
        <div>
          <strong>{{ product.merchant }}</strong>
          <h3>{{ product.name }}</h3>
        </div>
        <span>{{ product.tag }}</span>
      </div>
      <p>{{ product.desc }}</p>
      <div class="meta-row">
        <span>⭐ {{ product.rating }}</span>
        <span>月售 {{ product.sales }}</span>
        <span>{{ product.distance }}</span>
      </div>
      <div class="info-lines">
        <span>{{ product.type }} · {{ product.delivery }}</span>
        <span>{{ product.rank }}</span>
        <span>📍 {{ product.address }}</span>
        <em>“{{ product.review }}”</em>
      </div>
      <div class="price-row">
        <div>
          <b>¥{{ product.price.toFixed(2) }}</b>
          <del>¥{{ product.originalPrice }}</del>
        </div>
        <button @click.stop="emit('add', product)">{{ actionText }}</button>
      </div>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps({
  product: { type: Object, required: true },
  cartCount: { type: Number, default: 0 }
})
const emit = defineEmits(['add'])
const router = useRouter()

const actionText = computed(() => (props.cartCount ? `购物车 ×${props.cartCount}` : '加入购物车'))

function goDetail() {
  router.push(`/merchant/${props.product.id}`)
}
</script>