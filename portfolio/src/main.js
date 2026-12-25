import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
  import(/* @vite-ignore */ 'https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js')
}

createApp(App).mount('#app')
