<template>
  <header class="border-b-4 border-f1-red bg-black px-6 py-4">
    <div class="mx-auto flex w-full max-w-7xl items-center justify-between gap-6">
      <RouterLink :to="{ name: 'home' }" class="text-2xl font-black italic tracking-tight text-white sm:text-3xl">
        F1<span class="text-f1-red">COMMUNITY</span>
      </RouterLink>

      <nav class="flex items-center gap-5 text-xs font-bold tracking-[0.2em] text-slate-100 sm:text-sm">
        <RouterLink :to="{ name: 'home' }" class="transition-colors hover:text-f1-red">LATEST</RouterLink>
        <a class="cursor-not-allowed text-slate-500" aria-disabled="true">VIDEO</a>
        <a class="cursor-not-allowed text-slate-500" aria-disabled="true">RESULTS</a>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { RouterLink } from "vue-router";
</script>
