import {createSSRApp} from 'vue'
import Utrecht from './paginas/Utrecht.vue'
import '@/styles/base.css'

createSSRApp(Utrecht).mount('#app')
