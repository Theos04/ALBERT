<template>
  <div>
    <h1 style="color: red; font-size: 36px;">WHATSAPP BOT DASHBOARD</h1>
    <p style="color: blue;">Vue 3 + Vite is working!</p>
    <button @click="count++" style="padding: 10px 20px; background: green; color: white;">
      Click me: {{ count }}
    </button>
    <div style="margin-top: 20px;">
      <h2>Status: <span style="color: green;">? Working</span></h2>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

const count = ref(0);
console.log("App.vue is loading, count:", count.value);
</script>

<style>
body {
  background-color: #f5f5f5;
  padding: 40px;
}
</style>
