<template>
  <main class="mx-auto w-full max-w-4xl p-6">
    <section v-if="!hasSupabaseConfig" class="rounded border border-red-400/40 bg-red-950/30 p-6 text-red-100">
      <h2 class="text-xl font-bold">缺少 Supabase 配置</h2>
      <p class="mt-2 text-sm text-red-200">请先配置环境变量后再访问新闻详情页。</p>
    </section>

    <section v-else-if="loading" class="flex h-64 items-center justify-center">
      <div class="h-12 w-12 animate-spin rounded-full border-b-2 border-f1-red"></div>
    </section>

    <section v-else-if="errorMessage" class="rounded border border-red-400/40 bg-red-950/30 p-6 text-red-100">
      <h2 class="text-xl font-bold">详情加载失败</h2>
      <p class="mt-2 text-sm text-red-200">{{ errorMessage }}</p>
      <button class="mt-4 rounded bg-f1-red px-4 py-2 text-sm font-bold text-white hover:bg-red-700" @click="reload">
        重试
      </button>
    </section>

    <section v-else-if="!news" class="rounded border border-slate-700 bg-[#1f1f27] p-8 text-center">
      <h2 class="text-2xl font-bold">新闻不存在或尚未发布</h2>
      <RouterLink :to="{ name: 'home' }" class="mt-5 inline-block rounded bg-f1-red px-5 py-2 text-sm font-bold">
        返回首页
      </RouterLink>
    </section>

    <article v-else class="overflow-hidden bg-[#1b1b24]">
      <img v-if="news.coverImageUrl" :src="news.coverImageUrl" :alt="news.title" class="h-[300px] w-full object-cover sm:h-[420px]" />
      <header class="border-b border-slate-800 p-6 sm:p-8">
        <p class="text-xs font-bold uppercase tracking-[0.2em] text-f1-red">{{ news.category }}</p>
        <h1 class="mt-4 text-3xl font-black italic uppercase leading-tight sm:text-5xl">{{ news.title }}</h1>
        <p class="mt-4 text-sm uppercase tracking-[0.18em] text-slate-400">{{ formatPublishDate(news.published_at) }}</p>
        <p class="mt-4 text-lg text-slate-300">{{ news.summary }}</p>
      </header>
      <section class="p-6 text-base leading-8 text-slate-200 sm:p-8">
        <p class="whitespace-pre-wrap">{{ news.content }}</p>
      </section>
    </article>
  </main>
</template>

<script setup>
import { ref, watch } from "vue";
import { RouterLink, useRoute } from "vue-router";
import { fetchNewsBySlug, formatPublishDate } from "../lib/news";
import { hasSupabaseConfig } from "../lib/supabase";

const route = useRoute();
const loading = ref(true);
const errorMessage = ref("");
const news = ref(null);

async function load(slug) {
  loading.value = true;
  errorMessage.value = "";

  try {
    news.value = await fetchNewsBySlug(slug);
  } catch (error) {
    console.error("Failed to load detail", error);
    errorMessage.value = error instanceof Error ? error.message : "Unknown error";
  } finally {
    loading.value = false;
  }
}

function reload() {
  const slug = route.params.slug;
  if (typeof slug === "string" && slug) {
    load(slug);
  }
}

watch(
  () => route.params.slug,
  (slugValue) => {
    if (!hasSupabaseConfig) {
      loading.value = false;
      return;
    }

    if (typeof slugValue !== "string" || !slugValue) {
      loading.value = false;
      news.value = null;
      return;
    }

    load(slugValue);
  },
  { immediate: true },
);
</script>
