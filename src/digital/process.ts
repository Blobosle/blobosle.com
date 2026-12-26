type Context = CanvasRenderingContext2D
export type Photo = ImageBitmap | HTMLImageElement

interface Settings {
  scale: number
  maxDimension: number
  intensity: number
  sharpening: number
  vignette: number
  grain: number
  stamp: string
}

function colorMood(ctx: Context, amount: number) {
  const { width, height } = ctx.canvas
  const temp = document.createElement('canvas')
  temp.width = width
  temp.height = height
  const copy = temp.getContext('2d')!
  const warmth = 0.15 + amount * 0.2
  const saturation = 1.05 + amount * 0.2
  const contrast = 1.05 + amount * 0.12
  copy.filter = `sepia(${warmth}) saturate(${saturation}) contrast(${contrast})`
  copy.drawImage(ctx.canvas, 0, 0)
  ctx.clearRect(0, 0, width, height)
  ctx.drawImage(temp, 0, 0)
}

function sharpen(ctx: Context, strength: number) {
  const { width, height } = ctx.canvas
  const source = ctx.getImageData(0, 0, width, height).data
  const result = ctx.createImageData(width, height)
  const stride = width * 4

  // The four neighbours and the centre are the only non-zero kernel weights.
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const pixel = (y * width + x) * 4
      for (let i = pixel; i < pixel + 3; i++) {
        result.data[i] =
          -source[i - stride] * strength - source[i - 4] * strength +
          source[i] * (1 + 4 * strength) -
          source[i + 4] * strength - source[i + stride] * strength
      }
      result.data[pixel + 3] = source[pixel + 3] || 255
    }
  }
  ctx.putImageData(result, 0, 0)
}

function overlay(ctx: Context, fill: CanvasGradient | CanvasPattern, mode: GlobalCompositeOperation, opacity = 1) {
  ctx.save()
  ctx.globalCompositeOperation = mode
  ctx.globalAlpha = opacity
  ctx.fillStyle = fill
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height)
  ctx.restore()
}

function flash(ctx: Context, amount: number) {
  const { width, height } = ctx.canvas
  const x = width * 0.28
  const y = height * 0.22
  const bloom = ctx.createRadialGradient(x, y, 2, x, y, Math.max(width, height) * 0.7)
  bloom.addColorStop(0, `rgba(255,255,255,${0.35 * amount})`)
  bloom.addColorStop(1, 'rgba(255,255,255,0)')
  overlay(ctx, bloom, 'lighter')
}

function vignette(ctx: Context, amount: number) {
  const { width, height } = ctx.canvas
  const x = width / 2
  const y = height / 2
  const radius = Math.hypot(width, height) / 1.2
  const shade = ctx.createRadialGradient(x, y, radius * 0.25, x, y, radius)
  shade.addColorStop(0, 'rgba(0,0,0,0)')
  shade.addColorStop(1, `rgba(0,0,0,${amount})`)
  overlay(ctx, shade, 'multiply')
}

function filmGrain(ctx: Context, amount: number) {
  const tile = document.createElement('canvas')
  tile.width = tile.height = 220
  const noise = tile.getContext('2d')!
  const pixels = noise.createImageData(tile.width, tile.height)
  const { data } = pixels
  for (let i = 0; i < data.length; i += 4) {
    data[i] = data[i + 1] = data[i + 2] = Math.floor(Math.random() * 255)
    data[i + 3] = 255
  }
  noise.putImageData(pixels, 0, 0)
  overlay(ctx, ctx.createPattern(tile, 'repeat')!, 'soft-light', amount * 0.35)
}

function dateStamp(ctx: Context, text: string) {
  const { width, height } = ctx.canvas
  const side = Math.max(width, height)
  const padding = Math.max(10, Math.round(side * 0.012))
  const size = Math.max(14, Math.round(side * 0.028))
  ctx.save()
  ctx.font = `${size}px Courier, "Courier New", monospace`
  ctx.textBaseline = 'bottom'
  ctx.textAlign = 'right'
  ctx.fillStyle = 'rgba(0,0,0,0.55)'
  ctx.shadowColor = 'rgba(0,0,0,0.6)'
  ctx.shadowBlur = size * 0.45
  ctx.fillText(text, width - padding, height - padding)
  ctx.shadowBlur = size * 0.1
  ctx.shadowColor = 'rgba(255,140,0,0.7)'
  ctx.fillStyle = '#c75100'
  ctx.fillText(text, width - padding, height - padding)
  ctx.restore()
}

export function outputSize({ width, height }: Pick<Photo, 'width' | 'height'>, scale: number, maxDimension: number) {
  const factor = Math.max(0.1, Math.min(scale, maxDimension / Math.max(width, height)))
  return {
    width: Math.max(1, Math.round(width * factor)),
    height: Math.max(1, Math.round(height * factor)),
  }
}

export function processPhoto(photo: Photo, canvas: HTMLCanvasElement, settings: Settings) {
  const { scale, maxDimension, intensity, sharpening, grain, stamp } = settings
  const size = outputSize(photo, scale, maxDimension)
  canvas.width = size.width
  canvas.height = size.height

  const ctx = canvas.getContext('2d')!
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(photo, 0, 0, canvas.width, canvas.height)
  colorMood(ctx, intensity * 0.25)
  if (sharpening > 0.01) sharpen(ctx, 0.8 * sharpening + 0.05)
  if (intensity) flash(ctx, intensity)
  if (settings.vignette) vignette(ctx, settings.vignette * 0.7)
  if (grain) filmGrain(ctx, grain)
  colorMood(ctx, 0.15 + intensity * 0.15)
  if (stamp) dateStamp(ctx, stamp)
}
