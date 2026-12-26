// Compare React's generated hints. A browser decides which requests to issue.
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { preload } from 'react-dom'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

const vite = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
})
try {
  const { default: Portfolio } = await vite.ssrLoadModule('/src/Portfolio.tsx')
  const { projectImages, previewSrcSet } = await vite.ssrLoadModule('/src/components/projects/catalog.ts')
  function UnconditionalHints() {
    for (const image of projectImages) {
      preload(image, { as: 'image', fetchPriority: 'low', imageSrcSet: previewSrcSet(image) })
    }
    return null
  }
  const home = renderToStaticMarkup(createElement(Portfolio))
  const baseline = renderToStaticMarkup(createElement(UnconditionalHints))
  const media = '(any-hover: hover)'

  const links = home.match(/<link [^>]*(?:imageSrcSet|href)="\/images\/[^>]*>/gi) ?? []
  assert.equal(links.length, projectImages.length)
  assert.ok(links.every(link => link.includes(`media="${media}"`)))
  assert.equal(links.join('').replaceAll(` media="${media}"`, ''), baseline)
  console.log(`${links.length} image hints are conditional on ${media}.`)
} finally {
  await vite.close()
}
