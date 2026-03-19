<template>
  <main class="mx-auto w-full max-w-7xl p-6">
    <section v-if="!hasSupabaseConfig" class="rounded border border-red-400/40 bg-red-950/30 p-6 text-red-100">
      <h2 class="text-xl font-bold">缺少 Supabase 配置</h2>
      <p class="mt-2 text-sm text-red-200">
        请在项目根目录创建 <code>.env</code>，并设置 <code>VITE_SUPABASE_URL</code> 与 <code>VITE_SUPABASE_ANON_KEY</code>。
      </p>
    </section>

    <section v-else-if="loading" class="flex h-64 items-center justify-center">
      <div class="h-12 w-12 animate-spin rounded-full border-b-2 border-f1-red"></div>
    </section>

    <section v-else-if="errorMessage" class="rounded border border-red-400/40 bg-red-950/30 p-6 text-red-100">
      <h2 class="text-xl font-bold">新闻加载失败</h2>
      <p class="mt-2 text-sm text-red-200">{{ errorMessage }}</p>
      <button class="mt-4 rounded bg-f1-red px-4 py-2 text-sm font-bold text-white hover:bg-red-700" @click="loadNews">
        重试
      </button>
    </section>

    <section v-else-if="!heroNews" class="rounded border border-slate-700 bg-[#1f1f27] p-8 text-center">
      <h2 class="text-2xl font-bold">还没有已发布新闻</h2>
      <p class="mt-3 text-slate-400">请在 Supabase Dashboard 的 <code>news</code> 表新增内容并设置发布时间。</p>
    </section>

    <section v-else>
      <RouterLink
        :to="{ name: 'news-detail', params: { slug: heroNews.slug } }"
        class="group relative mb-12 block cursor-pointer overflow-hidden border-b-8 border-r-8 border-f1-red"
      >
        <img
          v-if="heroNews.coverImageUrl"
          :src="heroNews.coverImageUrl"
          :alt="heroNews.title"
          class="h-[420px] w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-[500px]"
        />
        <div v-else class="flex h-[420px] w-full items-center justify-center bg-[#2d2d37] sm:h-[500px]">
          <span class="text-sm tracking-[0.3em] text-slate-300">NO HERO IMAGE</span>
        </div>

        <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/55 to-transparent p-6 sm:p-8">
          <p class="inline-block bg-f1-red px-3 py-1 text-xs font-bold uppercase tracking-[0.2em]">
            {{ heroNews.category }}
          </p>
          <h1 class="mt-4 text-3xl font-black italic leading-tight uppercase sm:text-5xl">{{ heroNews.title }}</h1>
          <p class="mt-4 max-w-2xl text-slate-300">{{ heroNews.summary }}</p>
          <p class="mt-4 text-xs uppercase tracking-[0.2em] text-slate-400">
            Published {{ formatPublishDate(heroNews.published_at) }}
          </p>
        </div>
      </RouterLink>

      <div class="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        <NewsCard v-for="item in newsList" :key="item.id" :item="item" />
      </div>
    </section>
  </main>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { RouterLink } from "vue-router";
import NewsCard from "../components/NewsCard.vue";
import { fetchPublishedNews, formatPublishDate } from "../lib/news";
import { hasSupabaseConfig } from "../lib/supabase";

const loading = ref(true);
const errorMessage = ref("");
const heroNews = ref(null);
const newsList = ref([]);

async function loadNews() {
  loading.value = true;
  errorMessage.value = "";

  try {
    const items = await fetchPublishedNews();

    if (items.length === 0) {
      heroNews.value = null;
      newsList.value = [];
      return;
    }

    const selectedHero = items.find((item) => item.is_hero) || items[0];
    heroNews.value = selectedHero;
    newsList.value = items.filter((item) => item.id !== selectedHero.id);
  } catch (error) {
    console.error("Failed to load news", error);
    errorMessage.value = error instanceof Error ? error.message : "Unknown error";
  } finally {
    loading.value = false;
  }
}

onMounted(() => {
  if (!hasSupabaseConfig) {
    loading.value = false;
    return;
  }

  loadNews();
});
</script>
