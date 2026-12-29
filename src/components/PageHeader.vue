<template>
  <header class="compact-header">
    <button v-if="back" class="back-button" @click="router.back()">‹</button>
    <div>
      <p class="eyebrow">{{ eyebrow }}</p>
      <h1>{{ title }}</h1>
    </div>
    <slot name="right" />
  </header>
</template>

<script setup>
import { useRouter } from 'vue-router'

defineProps({
  title: { type: String, required: true },
  eyebrow: { type: String, default: 'Meituan' },
  back: { type: Boolean, default: false }
})

const router = useRouter()
</script>
