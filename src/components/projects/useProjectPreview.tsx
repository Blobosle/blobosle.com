import { useRef, useState, type PointerEvent } from 'react'
import { previewSrcSet } from './catalog'

interface Preview {
  image: string
  previous?: string
  leaving: boolean
}

export function useProjectPreview() {
  const owner = useRef<number | null>(null)
  const position = useRef<HTMLDivElement>(null)
  const [preview, setPreview] = useState<Preview | null>(null)

  function previewHandlers(image: string) {
    function track(event: PointerEvent) {
      if (event.pointerType === 'touch') return

      const style = position.current?.style
      style?.setProperty('--pointer-x', `${event.clientX}px`)
      style?.setProperty('--pointer-y', `${event.clientY}px`)

      if (owner.current === event.pointerId) return
      owner.current = event.pointerId
      setPreview(current => ({ image, previous: current?.image, leaving: false }))
    }

    return {
      onPointerEnter: track,
      onPointerMove: track,
      onPointerLeave(event: PointerEvent) {
        if (event.pointerType === 'touch' || owner.current !== event.pointerId) return
        owner.current = null
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        setPreview(current => current && !reducedMotion ? { ...current, leaving: true } : null)
      },
    }
  }

  const floatingPreview = (
    <div
      ref={position}
      className="pointer-events-none fixed top-0 left-0 z-50 h-50 w-[225px]
                 translate-x-preview-x translate-y-preview-y md:h-80 md:w-90"
    >
      {preview && (
        <div
          className={`relative size-full overflow-hidden rounded-2xl bg-white shadow-xl motion-reduce:animate-none
            ${preview.leaving ? 'animate-preview-out' : 'animate-preview-in'}`}
          onAnimationEnd={event => {
            if (preview.leaving && event.target === event.currentTarget) setPreview(null)
          }}
        >
          {preview.previous && (
            <img
              src={preview.previous}
              srcSet={previewSrcSet(preview.previous)}
              alt=""
              className="preview-image"
            />
          )}
          <img
            key={preview.image}
            src={preview.image}
            srcSet={previewSrcSet(preview.image)}
            decoding="async"
            alt=""
            className="preview-image origin-bottom motion-safe:animate-preview-image"
          />
        </div>
      )}
    </div>
  )

  return { previewHandlers, floatingPreview }
}
