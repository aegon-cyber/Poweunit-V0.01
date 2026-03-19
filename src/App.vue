<template>
  <div class="min-h-screen bg-[#15151e] text-white">
    <SiteHeader />
    <RouterView />
  </div>
</template>

<script setup>
import { RouterView } from "vue-router";
import SiteHeader from "./components/SiteHeader.vue";
</script>
