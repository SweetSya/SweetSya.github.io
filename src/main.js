import { createApp } from "vue";
import AOS from "aos";
import "aos/dist/aos.css";
import App from "./App.vue";
import router from "./router/index.js";
import "./assets/styles/main.css";

const app = createApp(App);
app.use(router);
app.mount("#app");

if (typeof window !== "undefined") {
  AOS.init({
    duration: 650,
    easing: "ease-out-cubic",
    once: true,
    offset: 48,
    disable: () =>
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  });
}
