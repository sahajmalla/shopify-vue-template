import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { installShopifyNavigation } from './lib/navigation'
import './assets/main.css'

const app = createApp(App)

app.use(router)
installShopifyNavigation(router)

app.mount('#app')
