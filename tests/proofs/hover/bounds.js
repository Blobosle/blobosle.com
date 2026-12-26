// Run at each viewport size in README.md with the pointer outside My Work.
(async () => {
  const target = document.querySelector('#work li > a')
  function send(type, clientX, clientY) {
    target.dispatchEvent(new PointerEvent('pointer' + type, {
      bubbles: true, pointerId: 1, pointerType: 'mouse', clientX, clientY,
    }))
  }
  const frame = () => new Promise(resolve => requestAnimationFrame(resolve))
  const desktop = matchMedia('(min-width: 48rem)').matches
  const normalWidth = desktop ? 22.5 * parseFloat(getComputedStyle(document.documentElement).fontSize) : 225
  const viewportWidth = document.documentElement.clientWidth
  const viewportHeight = document.documentElement.clientHeight
  const width = Math.min(normalWidth, viewportWidth - 32, (viewportHeight - 32) * 9 / 8)
  const height = width * 8 / 9
  const tolerance = 0.05 // Allow subpixel layout rounding.
  send('over', 0, 0)
  await frame()
  await frame()
  const panel = document.querySelector('#work .preview-panel')
  await Promise.all(panel.getAnimations().map(animation => animation.finished))
  for (const x of [0, viewportWidth - 1]) {
    for (const y of [0, viewportHeight - 1]) {
      send('move', x, y)
      await frame()
      const rect = panel.getBoundingClientRect()
      const left = Math.min(x + 20, viewportWidth - width - 16)
      const top = Math.min(y + 20, viewportHeight - height - 16)
      if (Math.abs(rect.width - width) > tolerance || Math.abs(rect.height - height) > tolerance ||
          Math.abs(rect.left - left) > tolerance || Math.abs(rect.top - top) > tolerance) {
        throw new Error(`Unexpected popup at ${x},${y}: ${JSON.stringify(rect)}`)
      }
    }
  }
  const rect = panel.getBoundingClientRect()
  send('out', 0, 0)
  await frame()
  await frame()
  await Promise.all(panel.getAnimations().map(animation => animation.finished))
  return { viewport: [viewportWidth, viewportHeight], size: [rect.width, rect.height] }
})()
