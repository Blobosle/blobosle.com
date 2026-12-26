// Alternate two visible rows once per animation frame with both images decoded.
(async () => {
  const rows = [...document.querySelectorAll('#work li > a')].slice(0, 2)
  rows[0].scrollIntoView({ block: 'center', behavior: 'instant' })
  const positions = rows.map(row => row.getBoundingClientRect())
  const frame = () => new Promise(resolve => requestAnimationFrame(resolve))
  const active = () => document.querySelector('#work .preview-image:last-child')
  function send(index, type) {
    const { x, y, height } = positions[index]
    rows[index].dispatchEvent(new PointerEvent('pointer' + type, {
      bubbles: true, pointerId: 1, pointerType: 'mouse', clientX: x + 80, clientY: y + height / 2,
    }))
  }
  send(0, 'over')
  await frame()
  await frame()
  await active().decode()
  send(0, 'out')
  send(1, 'over')
  await frame()
  await frame()
  await active().decode()

  const intervals = []
  const seen = new WeakSet()
  let nodes = 0
  let previous = await frame()
  let missed = 0
  for (let i = 0; i < 120; i++) {
    const index = i % 2
    send(1 - index, 'out')
    send(index, 'over')
    const now = await frame()
    intervals.push(now - previous)
    previous = now
    const image = active()
    if (!seen.has(image)) {
      seen.add(image)
      nodes++
    }
    if (!image.src.endsWith(index ? '/slayterHIL.webp' : '/boilermate.webp')) missed++
  }
  send(1, 'out')
  intervals.sort((a, b) => a - b)
  const p95 = intervals[Math.ceil(intervals.length * 0.95) - 1]
  return { samples: intervals.length, nodes, missed, p95ms: p95.toFixed(2) }
})()
