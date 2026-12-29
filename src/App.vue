<template>
  <main class="phone-shell">
    <RouterView />
    <TabBar />
    <ToastHost />
  </main>
</template>

<script setup>
import TabBar from './components/TabBar.vue'
import ToastHost from './components/ToastHost.vue'
</script>
