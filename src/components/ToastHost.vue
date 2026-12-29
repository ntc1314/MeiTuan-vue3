<template>
  <div v-if="ui.toast" class="toast">{{ ui.toast }}</div>
</template>

<script setup>
import { useUiStore } from '../stores/ui'

const ui = useUiStore()
</script>
