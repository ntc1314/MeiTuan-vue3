<template>
  <label class="search-box">
    <span>🔎</span>
    <input :value="modelValue" :placeholder="placeholder" @input="emit('update:modelValue', $event.target.value)" />
  </label>
</template>

<script setup>
defineProps({
  modelValue: { type: String, default: '' },
  placeholder: { type: String, default: '搜索商家或套餐' }
})
const emit = defineEmits(['update:modelValue'])
</script>
