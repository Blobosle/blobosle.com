import { preview } from 'vite'

// Hold preloads until the test releases them. Use one tab per server.
function pendingImages(server) {
  const gates = new Map()
  server.middlewares.use(async (request, response, next) => {
    const path = request.url
    if (path === '/?cold') {
      for (const gate of gates.values()) gate.resolve()
      for (const name of ['slayterHIL', 'screen-copy', 'elite-edge']) {
        gates.set(name, Promise.withResolvers())
      }
    }
    for (const [name, gate] of gates) {
      if (path === '/release/' + name) {
        gate.resolve()
        gates.delete(name)
        response.end()
        return
      }
      if (path.startsWith('/images/' + name)) await gate.promise
    }
    next()
  })
}

const server = await preview({
  preview: { port: 4352, strictPort: true },
  plugins: [{ name: 'pending-images', configurePreviewServer: pendingImages }],
})
server.printUrls()
