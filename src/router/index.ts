import {
  createWebHistory,
  createRouter,
  type RouteLocationNormalizedLoaded,
} from "vue-router";
import Home from "../pages/Home.vue";
import Demo1 from "@/pages/Demo1.vue";
import Demo2 from "@/pages/Demo2.vue";
import Demo3 from "@/pages/Demo3.vue";
import Demo4 from "@/pages/Demo4.vue";
import Demo5 from "@/pages/Demo5.vue";
import Demo6 from "@/pages/Demo6.vue";
import Demo7 from "@/pages/Demo7.vue";
import Demo8 from "@/pages/Demo8.vue";
const routes = [
  {
    name: 'Home',
    path: "/",
    component: Home,
    props: (route: RouteLocationNormalizedLoaded) => ({ title: route.query.title })
  },
  {
    path: "/school",
    component: Demo1,
    props: (route: RouteLocationNormalizedLoaded) => ({ title: route.query.title })
  },
  {
    path: "/teaching",
    component: Demo2,
    props: (route: RouteLocationNormalizedLoaded) => ({ title: route.query.title })
  },
  {
    path: "/graduates",
    component: Demo3,
    props: (route: RouteLocationNormalizedLoaded) => ({ title: route.query.title })
  },
  {
    path: "/research",
    component: Demo4,
    props: (route: RouteLocationNormalizedLoaded) => ({ title: route.query.title })
  },
  {
    path: "/recruitment",
    component: Demo5,
    props: (route: RouteLocationNormalizedLoaded) => ({ title: route.query.title })
  },
  {
    path: "/talent",
    component: Demo6,
    props: (route: RouteLocationNormalizedLoaded) => ({ title: route.query.title })
  },
  {
    path: "/international",
    component: Demo7,
    props: (route: RouteLocationNormalizedLoaded) => ({ title: route.query.title })
  },
  {
    path: "/entrepreneurship",
    component: Demo8,
    props: (route: RouteLocationNormalizedLoaded) => ({ title: route.query.title })
  }

]
export default createRouter(
  {
    history: createWebHistory(),
    routes,

  }
)