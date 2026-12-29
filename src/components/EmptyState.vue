<template>
  <div class="empty-state" :class="{ tall }">
    <strong>{{ title }}</strong>
    <span>{{ description }}</span>
    <slot />
  </div>
</template>

<script setup>
defineProps({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  tall: { type: Boolean, default: false }
})
</script>
