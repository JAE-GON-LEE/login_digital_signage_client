import { createRouter, createWebHistory } from "vue-router";
import Home from "@/pages/Home.vue";
import About from "@/pages/About.vue";
import Shop from "@/pages/Shop.vue";
import Contact from "@/pages/Contact.vue";
import Login from "@/pages/Login.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", component: Home },
    { path: "/about", component: About },
    { path: "/shop", component: Shop },
    { path: "/contact", component: Contact },
    { path: "/login", component: Login },
  ],
});

export default router;
