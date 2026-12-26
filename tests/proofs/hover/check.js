// Run with normal motion after #work mounts. See README.md.
(async () => {
  const [a, b, c, d] = document.querySelectorAll('#work li > a')
  const popup = document.querySelector('#work > div:last-child')
  const images = () => [...popup.querySelectorAll('img')]
  const active = () => images().at(-1)
  const frame = () => new Promise(resolve => requestAnimationFrame(resolve))
  const results = {}
  function check(ok, message) {
    if (!ok) throw new Error(message)
  }
  function send(target, type, pointerId = 1) {
    target.dispatchEvent(new PointerEvent('pointer' + type, {
      bubbles: true, pointerId, pointerType: pointerId === 1 ? 'mouse' : 'pen',
      clientX: 100, clientY: 200,
    }))
  }
  async function step(target, type, pointerId) {
    send(target, type, pointerId)
    await frame()
    await frame()
  }
  async function settle() {
    await Promise.all(popup.getAnimations({ subtree: true }).map(animation => animation.finished))
    await frame()
    await frame()
  }
  function requestCopy() {
    const copy = new Image()
    copy.srcset = active().srcset
    copy.src = active().src
    return copy
  }

  check(!active() && !matchMedia('(prefers-reduced-motion: reduce)').matches, 'Start outside with normal motion')
  await step(a, 'over')
  const first = active()
  await first.decode()
  await settle()

  if (location.search === '?cold') {
    const release = name => fetch('/release/' + name)
    try {
      send(a, 'out')
      await step(b, 'over')
      check(!active().complete && images()[0].complete, 'Expected loaded A and pending B')
      const second = requestCopy()
      send(b, 'out')
      await step(a, 'over')
      check(images().length === 1 && active() === first, 'Returning to A recreated or duplicated it')
      send(a, 'out')
      await step(b, 'over')
      check(images()[0] === first && !active().complete, 'Lost A on the second visit to B')
      send(b, 'out')
      await step(c, 'over')
      check(!active().complete && active().src.endsWith('/screen-copy.webp'), 'Expected pending C')
      const third = active()
      results.loadedBackground = images()[0] === first && first.naturalWidth > 0
      results.loadedLayers = images().filter(img => img.complete && img.naturalWidth).length
      check(results.loadedBackground && results.loadedLayers === 1, 'Lost the loaded background')
      await release('slayterHIL')
      await second.decode()
      await frame()
      check(!active().complete && active().src.endsWith('/screen-copy.webp'), 'Late B replaced C')
      check(images()[0] === first, 'Late B replaced A')
      await release('screen-copy')
      await third.decode()
      await settle()
      check(active() === third && third.naturalWidth && getComputedStyle(third).transform === 'none',
        'Delayed C failed to replace the background')
      send(c, 'out')
      await step(d, 'over')
      check(!active().complete && active().src.endsWith('/elite-edge.webp'), 'Expected pending D')
      const fourth = requestCopy()
      await step(d, 'out')
      await settle()
      check(!active(), 'Exit failed while D was pending')
      await release('elite-edge')
      await fourth.decode()
      await frame()
      check(!active(), 'Late D reopened preview')
    } finally {
      await Promise.all(['slayterHIL', 'screen-copy', 'elite-edge'].map(release))
    }
  } else {
    const panel = popup.querySelector('.preview-panel')
    await step(a, 'out')
    const [exit] = panel.getAnimations()
    exit.pause()
    exit.currentTime = 175
    const scale = () => Number(getComputedStyle(panel).scale)
    results.exitScale = scale()
    check(results.exitScale > 0.6 && results.exitScale < 1, 'Expected a partial exit')
    await step(a, 'over')
    const [reverse] = panel.getAnimations()
    reverse.pause()
    reverse.currentTime = 0
    results.reentryScale = scale()
    check(Math.abs(results.reentryScale - results.exitScale) < 0.001, 'Re-entry jumped in scale')
    reverse.play()
    results.sameRowLayers = images().length
    check(active() === first, 'Re-entry remounted the image')
    for (let i = 0; i < 20; i++) await step(a, 'move', i % 2 ? 1 : 2)
    results.ownerSwapLayers = images().length
    check(active() === first, 'Owner swap remounted the image')
    await settle()
    check(results.sameRowLayers === 1 && results.ownerSwapLayers === 1, 'Duplicate image')
    check(scale() === 1, 'Reversal did not finish at full size')

    let current = a
    let second
    let retained = 0
    let reused = 0
    for (let i = 0; i < 30; i++) {
      const previous = active()
      send(current, 'out')
      current = i % 2 ? a : b
      await step(current, 'over')
      check(images().length === 2 && active().src !== previous.src, 'Incorrect switch')
      if (i === 0) {
        second = active()
        await second.decode()
      } else if (active() === (current === a ? first : second)) reused++
      if (images()[0] === previous) retained++
      check(active().getAnimations().some(anim => anim.animationName === 'preview-image'), 'Lost reveal')
    }
    results.retainedOf30 = retained
    results.reusedOf29 = reused
    check(retained === 30 && reused === 29, 'Switching recreated images')
    await settle()
    await step(current, 'out')
    check(panel.getAnimations().length === 1, 'Missing exit')
    // Cancel the exit as a live change in reduced motion would.
    panel.style.transition = 'none'
    await frame()
    await frame()
    await frame()
    results.removedAfterCancel = !active()
    check(results.removedAfterCancel, 'Missing cleanup after canceled transition')
    await step(a, 'over')
    popup.querySelector('.preview-panel').style.transition = 'none'
    await step(a, 'out')
    await settle()
    check(!active(), 'Missing cleanup without a transition')
  }
  return results
})()
