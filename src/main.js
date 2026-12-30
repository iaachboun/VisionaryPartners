import {createSSRApp} from 'vue'
import App from './App.vue'
import '@/styles/base.css'

createSSRApp(App).mount('#app')
