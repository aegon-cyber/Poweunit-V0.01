<template>
  <RouterLink
    :to="{ name: 'news-detail', params: { slug: item.slug } }"
    class="group block overflow-hidden bg-[#1f1f27] transition-colors hover:bg-[#2b2b35]"
  >
    <div class="border-t-4 border-transparent transition-colors group-hover:border-f1-red">
      <img
        v-if="item.coverImageUrl"
        :src="item.coverImageUrl"
        :alt="item.title"
        class="h-48 w-full object-cover"
        loading="lazy"
      />
      <div v-else class="flex h-48 w-full items-center justify-center bg-[#2d2d37] text-xs tracking-widest text-slate-400">
        NO IMAGE
      </div>

      <div class="p-4">
        <p class="text-xs font-bold uppercase text-f1-red">{{ item.category }}</p>
        <h3 class="mt-2 line-clamp-2 text-xl font-bold leading-snug">{{ item.title }}</h3>
        <p class="mt-3 line-clamp-2 text-sm text-slate-400">{{ item.summary }}</p>
        <p class="mt-4 text-xs uppercase tracking-widest text-slate-500">{{ publishedLabel }}</p>
      </div>
    </div>
  </RouterLink>
</template>

<script setup>
import { computed } from "vue";
import { RouterLink } from "vue-router";
import { formatPublishDate } from "../lib/news";

const props = defineProps({
  item: {
    type: Object,
    required: true,
  },
});

const publishedLabel = computed(() => formatPublishDate(props.item.published_at));
</script>
