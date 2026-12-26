import { useEffect, useRef, type CSSProperties } from 'react'

type CursorTrailProps = {
  size?: number
  ease?: number
  color?: string
  hidden?: boolean
}

export default function CursorTrail({
  size = 32,
  ease = 0.15,
  color = 'bg-orange-500',
  hidden = false,
}: CursorTrailProps) {
  const trail = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const dot = trail.current
    if (!dot) return

    let x = -100
    let y = -100
    let targetX = x
    let targetY = y
    let frame = 0

    const follow = () => {
      x += (targetX - x) * ease
      y += (targetY - y) * ease
      dot.style.setProperty('--x', `${x}px`)
      dot.style.setProperty('--y', `${y}px`)
      const distance = Math.hypot(targetX - x, targetY - y)
      frame = distance > 0.1 ? requestAnimationFrame(follow) : 0
    }

    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      targetX = event.clientX - size / 2
      targetY = event.clientY - size / 2
      if (!frame) frame = requestAnimationFrame(follow)
    }

    window.addEventListener('pointermove', move)
    return () => {
      window.removeEventListener('pointermove', move)
      cancelAnimationFrame(frame)
    }
  }, [ease, size])

  return (
    <div
      ref={trail}
      aria-hidden="true"
      style={{ '--cursor-size': `${size}px` } as CSSProperties}
      className={`cursor-trail pointer-events-none fixed top-0 left-0 z-50
        size-(--cursor-size) rounded-full mix-blend-difference transition-opacity
        pointer-coarse:hidden motion-reduce:hidden ${color} ${hidden ? 'opacity-0' : 'opacity-90'}`}
    />
  )
}
