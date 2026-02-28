<!-- app/app.vue -->
<template>
  <div class="">
    <!-- Yuqori qism -->
    <Header />

    <!-- Sahifalar almashadigan joy (pages/index.vue shu yerga tushadi) -->
    <main class="flex-grow">
      <NuxtPage />
    </main>

    <!-- Pastki qism -->
    <Footer />
  </div>
</template>

<script setup lang="ts">
// Nuxt 4 da avtomatik import ishlaydi, hech narsa yozish shart emas
</script>