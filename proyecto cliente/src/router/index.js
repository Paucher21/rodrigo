import { createRouter, createWebHistory } from "vue-router";
import Home from "@/views/Home.vue";
import Cards from "@/views/Cards.vue";
import Events from "@/views/Events.vue";
import EventsTable from "@/views/EventsTable.vue";
import Teams from "@/views/Teams.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      name: "Home",
      component: Home,
    },
    {
      path: "/Cards",
      name: "Cards",
      component: Cards,
    },
    {
      path: "/Events/Table",
      name: "EventsTable",
      component: EventsTable,
    },
    {
      path: "/Events",
      name: "Events",
      component: Events,
    },
    {
      path: "/Teams",
      name: "Teams",
      component: Teams,
    },
  ],
});

export default router;
