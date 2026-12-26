import assert from 'node:assert/strict'
import { readFile, stat } from 'node:fs/promises'
import { after, test } from 'node:test'
import { createElement } from 'react'
import { renderToReadableStream } from 'react-dom/server'
import { MemoryRouter } from 'react-router'
import { createServer } from 'vite'

const vite = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
})
after(() => vite.close())

const { default: App } = await vite.ssrLoadModule('/src/App.tsx')

async function renderRoute(path) {
  const router = createElement(MemoryRouter, { initialEntries: [path] }, createElement(App))
  const stream = await renderToReadableStream(router)
  await stream.allReady
  return new Response(stream).text()
}

const home = await renderRoute('/')

test('the navigation points to a local PDF and existing sections', async () => {
  const resume = '/pages/Benjamin-Lertpunyaroj-Resume.pdf'
  assert.ok(home.includes(`href="${resume}"`))
  const file = await readFile(`public${resume}`)
  assert.equal(file.toString('ascii', 0, 5), '%PDF-')

  for (const section of ['about', 'work', 'contact']) {
    assert.ok(home.includes(`href="#${section}"`))
    assert.ok(home.includes(`id="${section}"`))
  }
})

test('the camera title and icon open the local camera page', async () => {
  assert.equal(home.match(/<a [^>]*href="\/digital\/"/g)?.length, 2)
  for (const path of ['/digital', '/digital/', '/digital/index.html']) {
    const camera = await renderRoute(path)
    assert.match(camera, /<title>Benji&#x27;s Digital Camera<\/title>/)
    assert.match(camera, /<input [^>]*type="file"/)
    assert.match(camera, /download="upscaled_nostalgic.jpg"/)
  }
})

test('the short links keep the original site destinations', async () => {
  assert.ok(home.includes('href="/linkedin/"'))
  for (const [path, destination] of [
    ['/lok', 'https://jolly-kelpie-21326d.netlify.app/'],
    ['/linkedin', 'https://www.linkedin.com/in/blobosle'],
  ]) {
    for (const suffix of ['', '/', '/index.html']) {
      const redirect = await renderRoute(path + suffix)
      assert.ok(redirect.includes(`href="${destination}"`), path + suffix)
    }
  }
})

const { projectImages, previewSrcSet } = await vite.ssrLoadModule('/src/components/projects/catalog.ts')

test('project previews use smaller local assets at lower densities', async () => {
  await Promise.all(projectImages.map(async image => {
    const candidates = previewSrcSet(image).split(', ').map(item => item.split(' '))
    assert.deepEqual(candidates.map(([, density]) => density), ['1x', '2x', '3x'])
    assert.equal(candidates[2][0], image)
    const [small, medium, full] = await Promise.all(candidates.map(([url]) => stat(`public${url}`)))
    assert.ok(small.size > 0 && small.size < medium.size && medium.size <= full.size, image)
  }))
})

test('project previews preload at low priority only on hover-capable devices', async () => {
  const links = home.match(/<link [^>]*(?:imageSrcSet|href)="\/images\/[^>]*>/gi) ?? []
  assert.equal(links.length, projectImages.length)
  for (const image of projectImages) {
    const link = links.find(tag => tag.match(/imageSrcSet="([^"]+)"/i)?.[1] === previewSrcSet(image))
    assert.ok(link, image)
    assert.match(link, /rel="preload"/)
    assert.match(link, /as="image"/)
    assert.match(link, /fetchPriority="low"/i)
    assert.match(link, /media="\(any-hover: hover\)"/)
  }
})

test('the camera scales both orientations and respects the selected size', async () => {
  const { outputSize } = await vite.ssrLoadModule('/src/digital/process.ts')
  assert.deepEqual(outputSize({ width: 400, height: 300 }, 1.5, 4096), { width: 600, height: 450 })
  assert.deepEqual(outputSize({ width: 800, height: 1200 }, 4, 1500), { width: 1000, height: 1500 })
})

test('the contribution calendar sorts by date and starts a new week on Sunday', async () => {
  const { buildWeeks } = await vite.ssrLoadModule('/src/components/projects/contributions.ts')
  const saturday = { date: '2026-01-03', count: 2 }
  const sunday = { date: '2026-01-04', count: 1 }
  const weeks = buildWeeks([sunday, saturday])
  assert.equal(weeks.length, 2)
  assert.equal(weeks[0][6], saturday)
  assert.equal(weeks[1][0], sunday)
})
