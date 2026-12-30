const { defineConfig } = require('@vue/cli-service')

// Elke pagina met een eigen adres is een los HTML-bestand met een eigen titel en beschrijving.
// Een nieuwe pagina hoort ook in src/vooraf.js en public/sitemap.xml.
const paginas = {
  index: {
    entry: 'src/main.js',
    template: 'public/index.html',
    filename: 'index.html',
  },
  utrecht: {
    entry: 'src/utrecht.js',
    template: 'src/paginas/utrecht.html',
    filename: 'website-laten-maken-utrecht/index.html',
  },
}

// Tweede bouwstap: dezelfde pagina's als script voor Node, voor scripts/prerender.js.
const vooraf = {
  outputDir: 'node_modules/.cache/vooraf',
  productionSourceMap: false,
  css: {extract: false},
  chainWebpack(config) {
    config.entryPoints.clear()
    config.entry('vooraf').add('./src/vooraf.js')
    config.target('node')
    config.output.filename('vooraf.js').libraryTarget('commonjs2')
    config.optimization.splitChunks(false).minimize(false)
    ;['html', 'preload', 'prefetch', 'copy'].forEach((naam) => config.plugins.delete(naam))
    // De opmaak zit al in de gewone bestanden en is hier niet nodig.
    config.module.rule('css').uses.clear()
    config.module.rule('css').oneOfs.clear()
    config.module.rule('css').use('leeg').loader(require.resolve('./scripts/leeg-loader.js'))
    config.module.rule('vue').use('vue-loader').tap((opties) => ({...opties, isServerBuild: true}))
  },
}

module.exports = defineConfig({
  transpileDependencies: true,
  ...(process.env.VOORAF ? vooraf : {pages: paginas}),
})
