import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { previewSrcSet } from './catalog'

interface Preview {
  image: string
  background?: string
  leaving: boolean
}

export function useProjectPreview() {
  const owner = useRef<number | null>(null)
  const position = useRef<HTMLDivElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const incoming = useRef<HTMLImageElement>(null)
  const [preview, setPreview] = useState<Preview | null>(null)
  const leaving = preview?.leaving

  useEffect(() => {
    if (!leaving || !panel.current) return

    // An interrupted exit can be canceled or never start at all.
    const exit = panel.current.getAnimations().map(animation => animation.finished)
    let canceled = false
    Promise.allSettled(exit).then(() => {
      if (!canceled) setPreview(current => current?.leaving ? null : current)
    })
    return () => { canceled = true }
  }, [leaving])

  function previewHandlers(image: string) {
    function track(event: PointerEvent) {
      if (event.pointerType === 'touch') return

      const style = position.current?.style
      style?.setProperty('--pointer-x', `${event.clientX}px`)
      style?.setProperty('--pointer-y', `${event.clientY}px`)

      if (owner.current === event.pointerId) return
      owner.current = event.pointerId

      // Keep the last loaded layer when crossing rows faster than images arrive.
      const visible = incoming.current
      const loaded = visible?.complete && visible.naturalWidth ? visible.getAttribute('src') : null
      setPreview(current => {
        if (image === current?.image) return current.leaving ? { ...current, leaving: false } : current
        return { image, background: loaded ?? current?.background, leaving: false }
      })
    }

    return {
      onPointerEnter: track,
      onPointerMove: track,
      onPointerLeave(event: PointerEvent) {
        if (event.pointerType === 'touch' || owner.current !== event.pointerId) return
        owner.current = null
        setPreview(current => current && { ...current, leaving: true })
      },
    }
  }

  const floatingPreview = (
    <div ref={position} className="pointer-events-none fixed inset-0 z-50 @container-size">
      {preview && (
        <div
          ref={panel}
          className="preview-panel relative aspect-9/8 w-[225px] max-w-preview
                     translate-x-preview-x translate-y-preview-y
                     overflow-hidden rounded-2xl bg-white shadow-xl md:w-90"
          data-leaving={leaving || undefined}
        >
          {preview.background && (
            <img
              key={preview.background}
              src={preview.background}
              srcSet={previewSrcSet(preview.background)}
              alt=""
              className="preview-image"
            />
          )}
          {preview.image !== preview.background && (
            <img
              ref={incoming}
              key={preview.image}
              src={preview.image}
              srcSet={previewSrcSet(preview.image)}
              decoding="async"
              alt=""
              className="preview-image origin-bottom motion-safe:animate-preview-image"
            />
          )}
        </div>
      )}
    </div>
  )

  return { previewHandlers, floatingPreview }
}
