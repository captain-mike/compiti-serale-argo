import { createRouter, createWebHistory } from "vue-router";
import Home from "@/components/views/Home.vue";
import SingleContact from "@/components/views/SingleContact.vue";
import NotFound from "@/components/views/NotFound.vue";

const routes = [
  {
    path: "/",
    name: "Home",
    component: Home,
  },
  {
    path: "/contact/:id",
    name: "SingleContact",
    component: SingleContact,
    props: true,
  },
  {
    path: "/404",
    name: "NotFound",
    component: NotFound,
  },
  // Catch-all route - deve essere l'ultima
  {
    path: "/:pathMatch(.*)*",
    redirect: "/404",
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
