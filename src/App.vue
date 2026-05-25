<script setup>
import ChatWindow from './components/ChatWindow.vue'
</script>

<template>
  <div class="main-layout">
    <ChatWindow />
  </div>
</template>

<style>
* { box-sizing: border-box; }
body { margin: 0; background-color: #f7f9fa; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
.main-layout { display: flex; justify-content: center; align-items: center; min-height: 100vh; }
</style>