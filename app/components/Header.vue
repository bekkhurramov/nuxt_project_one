<script setup lang="ts">

</script>

<template>
<header class="bg-[#F1F0EE]">
  <div class="container mx-auto max-w-[1185px] flex items-center justify-between px-4 py-3">
    <div class="flex items-center ">
      <img src="/images/hedaer_logo.svg" alt="">
    </div>
    <div class=" flex text-black items-center gap-[37px]">
     <router-link class="font-medium text-[16px] text-[#000000] hover:text-[#a37a4f]" to="/kurs">Kurslar</router-link>
     <router-link class="font-medium text-[16px] text-[#000000] hover:text-[#a37a4f]"  to="/blog">Blog</router-link>
      <button class="border-white bg-[#FFFFFF] hover:bg-[#a37a4f] text-black rounded-full px-[50px] py-[11px] ">Kirish</button>
      <img src="/images/Dark%20mode.svg" alt="">
    </div>
  </div>
</header>
</template>

<style scoped>

</style>