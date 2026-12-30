import { createApp } from "vue";
import "./assets/styles/index.scss";
import App from "./App.vue";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { mountExtras } from "../../shared/extras";

gsap.registerPlugin(ScrollTrigger);

createApp(App).mount("#app");
mountExtras("studio");
