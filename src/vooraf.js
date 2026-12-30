// Zet elke pagina tijdens het bouwen om naar HTML, zodat zoekmachines alle tekst direct lezen.
import {createSSRApp} from 'vue'
import {renderToString} from 'vue/server-renderer'
import App from './App.vue'
import Utrecht from './paginas/Utrecht.vue'

export const paginas = {
  'index.html': () => renderToString(createSSRApp(App)),
  'website-laten-maken-utrecht/index.html': () => renderToString(createSSRApp(Utrecht)),
}
