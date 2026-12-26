// Open the built site in a fresh agent-browser session with normal motion.
// agent-browser --session <name> eval --stdin < tests/proofs/preview-hover.js
// Run at each integer desktop device scale factor after preloads finish.
(async () => {
  const targets = [...document.querySelectorAll('#work > div:first-child, #work li > a')]
  const images = () => [...document.querySelectorAll('#work .preview-image')]
  const resources = () => performance.getEntriesByType('resource')
    .filter(entry => new URL(entry.name).pathname.startsWith('/images/'))
  const frame = () => new Promise(resolve => requestAnimationFrame(resolve))
  function check(ok, message) {
    if (!ok) throw new Error(message)
  }

  function send(target, type, relatedTarget) {
    target.dispatchEvent(new PointerEvent('pointer' + type, {
      bubbles: true, pointerType: 'mouse', pointerId: 1, clientX: 100, clientY: 200, relatedTarget,
    }))
  }

  const hints = [...document.querySelectorAll('link[as=image]')]
  check(targets.length > 1 && hints.length === targets.length, 'Missing targets or hints')
  const density = devicePixelRatio
  check([1, 2, 3].includes(density), 'Use 1x, 2x or 3x')
  const expected = hints.map(link => {
    const source = link.imageSrcset.split(/,\s*/).find(item => item.endsWith(` ${density}x`))
    check(source, 'Missing density in preload')
    return new URL(source.split(' ')[0], location.href).href
  })
  const initial = resources()
  check(initial.length === targets.length && expected.every(url =>
    initial.some(entry => entry.name === url)
  ), 'Expected one preload per image')

  let previous
  let switches = 0
  for (const target of [...targets, ...targets]) {
    if (previous) send(previous, 'out', target)
    send(target, 'over', previous)
    await frame()
    await frame()
    const layers = images()
    check(layers.length === (previous ? 2 : 1), 'Unexpected layer count')
    await Promise.all(layers.map(img => img.decode()))
    check(layers.at(-1).currentSrc === expected[targets.indexOf(target)], 'Wrong incoming image')
    if (previous) {
      check(layers[0].currentSrc === expected[targets.indexOf(previous)], 'Wrong previous image')
      switches++
    }
    previous = target
  }
  send(previous, 'out')
  const deadline = performance.now() + 1500
  while (images().length && performance.now() < deadline) await frame()
  check(images().length === 0, 'Preview stayed mounted after exit')
  check(resources().length === initial.length, 'Additional preview requests during hover')

  return {
    density, switches, requests: initial.length,
    encodedBytes: initial.every(entry => entry.encodedBodySize > 0)
      ? initial.reduce((sum, entry) => sum + entry.encodedBodySize, 0)
      : null,
  }
})()
