import { createRouter, createWebHashHistory } from "vue-router";
import HomePage from "../pages/HomePage.vue";
import NewsDetailPage from "../pages/NewsDetailPage.vue";

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: HomePage,
    },
    {
      path: "/news/:slug",
      name: "news-detail",
      component: NewsDetailPage,
    },
  ],
  scrollBehavior() {
    return { top: 0 };
  },
});

export default router;
