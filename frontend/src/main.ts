import { createApp } from "vue";
import { Quasar } from "quasar";
import { createPinia } from "pinia";
import "./css/tailwind.css";
import "@quasar/extras/material-icons/material-icons.css";
import "quasar/src/css/index.sass";
import "./style.css";
import App from "./App.vue";
import Router from "./router/index";
import {
  QueryClient,
  VueQueryPlugin,
  VueQueryPluginOptions,
} from "@tanstack/vue-query";
import Popper from "vue3-popper";

export const queryClient = new QueryClient();

export const vueQueryPluginOptions: VueQueryPluginOptions = {
  queryClient,
};
const pinia = createPinia();
const myApp = createApp(App);
myApp.use(Quasar, {
  plugins: {},
});
myApp.use(Router);
myApp.use(pinia);
myApp.use(VueQueryPlugin, vueQueryPluginOptions);

// eslint-disable-next-line vue/multi-word-component-names
myApp.component("Popper", Popper);

myApp.mount("#app");
