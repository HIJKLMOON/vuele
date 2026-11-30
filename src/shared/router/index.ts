import { createRouter, createWebHistory } from "vue-router";
import DefaultLayout from "@/shared/layouts/DefaultLayout.vue";
import NotFound from "@/shared/ui/NotFound.vue";

declare module "vue-router" {
  interface RouteMeta {
    title?: string;
  }
}

/** 路由字典 */
const routes = [
  {
    path: "/",
    component: DefaultLayout,
    children: [
      { path: "", redirect: { name: "book" } },
      {
        path: "book",
        name: "book",
        component: () => import("@/features/book/Book.vue"),
        meta: { title: "book" },
      },
      {
        path: "setting",
        name: "setting",
        component: () => import("@/features/setting/Setting.vue"),
        meta: { title: "setting" },
      },
    ],
  },
  {
    path: "/dashboard",
    name: "dashboard",
    component: () => import("@/features/dashboard/views/Dashboard.vue"),
  },
  {
    path: "/:pathMatch(.*)*",
    name: "not-found",
    component: NotFound,
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: routes,
});

router.afterEach((to) => {
  document.title = to.meta.title ?? "VueLe";
});

export default router;
