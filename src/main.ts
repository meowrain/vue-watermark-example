import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import watermark from './directives/watermark';
const app = createApp(App);
app.directive('watermark', watermark)
app.mount('#app')