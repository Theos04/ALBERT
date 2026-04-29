import { createRouter, createWebHistory } from "vue-router";

const routes = [
  {
    path: "/",
    name: "Landing",
    component: () => import("@/app/pages/TestPage.vue"),
  },
  {
    path: "/choose",
    name: "Choose",
    component: () => import("@/app/pages/ChooseBotPage.vue"),
  },
  {
    path: "/dashboard/ai",
    name: "AIDashboard",
    component: () => import("@/app/pages/AIDashboardPage.vue"),
  },
  {
    path: "/dashboard/bulky",
    name: "BulkyDashboard",
    component: () => import("@/app/pages/BulkyDashboardPage.vue"),
  },
  {
    path: "/:pathMatch(.*)*",
    name: "NotFound",
    component: () => import("@/app/pages/NotFoundPage.vue"),
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
