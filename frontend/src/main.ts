import { createApp } from "vue";
import App from "./App.vue";

console.log("Main.ts is loading...");

const app = createApp(App);
app.mount("#app");

console.log("App mounted!");
