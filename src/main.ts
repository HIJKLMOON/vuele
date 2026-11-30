import { createApp } from "vue";
import "@/shared/styles/index.css";
import App from "@/App.vue";
import router from "@/shared/router";

createApp(App).use(router).mount("#app");
