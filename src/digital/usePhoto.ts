import { useEffect, useRef, useState } from 'react'
import { processPhoto, type Photo } from './process'

async function decode(source: File): Promise<Photo> {
  try {
    return await createImageBitmap(source)
  } catch {
    // Some browsers and image formats require the HTML image decoder.
    const image = new Image()
    image.src = URL.createObjectURL(source)
    try {
      await image.decode()
      return image
    } finally {
      URL.revokeObjectURL(image.src)
    }
  }
}

const hints = {
  ready: 'Ready when your photo is ✨',
  loading: 'Loading image…',
  loaded: 'Image loaded. Tweak settings and press Process.',
  loadError: 'Could not load this image.',
  exporting: 'Exporting image…',
  done: 'Done. Download when ready.',
  exportError: 'Could not export this image.',
}

export function usePhoto() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const version = useRef(0)
  const [photo, setPhoto] = useState<Photo>()
  const [output, setOutput] = useState('–')
  const [downloadURL, setDownloadURL] = useState<string>()
  const [status, setStatus] = useState<keyof typeof hints>('ready')

  useEffect(() => () => {
    if (photo && 'close' in photo) photo.close()
  }, [photo])

  useEffect(() => () => {
    if (downloadURL) URL.revokeObjectURL(downloadURL)
  }, [downloadURL])

  function reset() {
    // Ignore any pending decode or export when the selection changes.
    version.current++
    setPhoto(undefined)
    setDownloadURL(undefined)
    setOutput('–')
    setStatus('ready')
    const preview = canvas.current!
    preview.getContext('2d')!.clearRect(0, 0, preview.width, preview.height)
  }

  async function load(source?: File) {
    if (!source?.type.startsWith('image/')) return
    reset()
    const current = version.current
    setStatus('loading')
    try {
      const image = await decode(source)
      if (version.current !== current || !canvas.current) {
        if ('close' in image) image.close()
        return
      }
      setPhoto(image)
      setStatus('loaded')
    } catch {
      if (version.current === current) setStatus('loadError')
    }
  }

  function exportPhoto(quality: number) {
    const current = ++version.current
    setDownloadURL(undefined)
    setStatus('exporting')
    canvas.current!.toBlob(blob => {
      if (version.current !== current || !canvas.current) return
      if (blob) setDownloadURL(URL.createObjectURL(blob))
      setStatus(blob ? 'done' : 'exportError')
    }, 'image/jpeg', quality / 100)
  }

  function process(settings: FormData) {
    if (!photo) return
    const preview = canvas.current!
    processPhoto(photo, preview, {
      scale: Number(settings.get('scale')),
      maxDimension: Math.max(512, parseInt(String(settings.get('maxdim') || '4096'), 10)),
      intensity: Number(settings.get('intensity')) / 100,
      sharpening: Number(settings.get('sharpen')) / 100,
      grain: Number(settings.get('grain')) / 100,
      vignette: Number(settings.get('vignette')) / 100,
      stamp: settings.has('stampOn') ? String(settings.get('stampText')).trim() : '',
    })
    setOutput(`${preview.width}×${preview.height}`)
    exportPhoto(Number(settings.get('quality')))
  }

  function changeQuality(quality: number) {
    if (status === 'done' || status === 'exporting') exportPhoto(quality)
  }

  return {
    canvas, load, reset, process, changeQuality, downloadURL, output,
    input: photo ? `${photo.width}×${photo.height}` : '–',
    canProcess: !!photo && status !== 'exporting',
    hint: hints[status],
  }
}
