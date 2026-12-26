// agent-browser --session <name> eval --stdin < tests/proofs/preview-input.js
// Start with the mouse outside My Work. Run with normal and reduced motion.
(async () => {
  const [first, second] = document.querySelectorAll('#work li > a')
  const popup = document.querySelector('#work > div:last-child')
  const active = () => popup.querySelector('img:last-child')?.getAttribute('src')
  const frame = () => new Promise(resolve => requestAnimationFrame(resolve))
  function check(ok, message) {
    if (!ok) throw new Error(message)
  }
  async function waitForExit() {
    const deadline = performance.now() + 1500
    while (active() && performance.now() < deadline) await frame()
    check(!active(), 'Exit left preview mounted')
  }
  async function pointer(target, type, pointerType, clientX) {
    const pointerId = { mouse: 1, pen: 2, touch: 3 }[pointerType]
    target.dispatchEvent(new PointerEvent('pointer' + type, {
      bubbles: true, pointerId, pointerType, clientX,
    }))
    await frame()
    await frame()
  }

  check(!active(), 'Start outside My Work')
  await pointer(first, 'over', 'touch', 40)
  check(!active(), 'Touch mounted preview before tap')
  await pointer(first, 'out', 'touch', 40)
  first.dispatchEvent(new MouseEvent('mouseover', { bubbles: true, clientX: 40 }))
  await frame()
  await frame()
  check(!active(), 'Tap mounted preview')
  await pointer(first, 'over', 'mouse', 80)
  check(active() === '/images/boilermate.webp', 'Mouse did not open preview')
  for (const type of ['over', 'move', 'out']) await pointer(second, type, 'touch', 120)
  check(active() === '/images/boilermate.webp' &&
    popup.style.getPropertyValue('--pointer-x') === '80px', 'Touch changed mouse preview')
  await pointer(second, 'over', 'pen', 140)
  await pointer(first, 'out', 'mouse', 90)
  check(active() === '/images/slayterHIL.webp', 'Non-owner dismissed pen preview')
  check(!popup.querySelector('.animate-preview-out'), 'Non-owner started an exit')
  await pointer(first, 'over', 'mouse', 100)
  check(active() === '/images/boilermate.webp', 'Mouse did not reclaim preview')
  await pointer(second, 'move', 'pen', 160)
  check(active() === '/images/slayterHIL.webp', 'Pen did not regain control on move')
  await pointer(second, 'out', 'pen', 160)
  await waitForExit()
  await pointer(first, 'move', 'mouse', 110)
  check(active() === '/images/boilermate.webp' &&
    popup.style.getPropertyValue('--pointer-x') === '110px', 'Mouse did not recover')
  await pointer(first, 'out', 'mouse', 110)
  await waitForExit()
  return { tapIgnored: true, mixedInput: true, reducedMotion: matchMedia('(prefers-reduced-motion)').matches }
})()
