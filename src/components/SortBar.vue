<template>
  <div class="sort-bar">
    <button v-for="item in sorts" :key="item.value" :class="{ active: modelValue === item.value }" @click="emit('update:modelValue', item.value)">
      {{ item.label }}
    </button>
  </div>
</template>

<script setup>
defineProps({ modelValue: { type: String, default: 'sales' } })
const emit = defineEmits(['update:modelValue'])
const sorts = [
  { value: 'sales', label: '销量优先' },
  { value: 'rating', label: '评分最高' },
  { value: 'price', label: '价格最低' },
  { value: 'distance', label: '距离最近' }
]
</script>
