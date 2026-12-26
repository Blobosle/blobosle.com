// node tests/proofs/preview-images.mjs [--write] [--decode]
// Requires Node 24+ and ImageMagick 7. Use --write to regenerate public/images
// from originals/images, or --decode to time libwebp with dwebp.
import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { runnerImport } from 'vite'

const { module: { previewSrcSet, projectImages } } = await runnerImport('./src/components/projects/catalog.ts')

function inspect(input) {
  const info = execFileSync('magick', ['identify', '-format', '%w %h %[opaque]', 'webp:-'], { input })
  const [w, h, opaque] = info.toString().split(' ')
  return { width: Number(w), height: Number(h), opaque }
}

// Compare center crops at the target resolution. Pixel error cannot judge legibility.
function cropError(path, input, size) {
  const crop = ['-resize', size + '^', '-gravity', 'center', '-extent', size]
  const error = execFileSync('magick', [
    '(', path, ...crop, ')', '(', 'webp:-', ...crop, ')',
    '-metric', 'RMSE', '-compare', '-format', '%[distortion]', 'info:',
  ], { input })
  return Number(error.toString())
}

// Optional libwebp timing. Excludes process startup, network, layout and paint.
function decodeMs(input) {
  const run = spawnSync('dwebp', ['-v', '--', '-'], { input, encoding: 'utf8' })
  assert.equal(run.status, 0, run.error?.message ?? run.stderr)
  const [, seconds] = /Time to decode picture: ([\d.]+)s/.exec(run.stderr)
  return Number(seconds) * 1000
}

function compareDecode(original, selected) {
  const samples = [[], []]
  const inputs = [original, selected]
  for (let i = 0; i < 5; i++) {
    for (const index of i % 2 ? [1, 0] : [0, 1]) {
      samples[index].push(decodeMs(inputs[index]))
    }
  }
  return samples.map(times => times.sort((a, b) => a - b)[2])
}

const bytes = { original: 0, '1x': 0, '2x': 0, '3x': 0 }
const pixels = { ...bytes }
console.log('URL, density, candidate bytes, selected bytes, selected crop RMSE')
for (const url of projectImages) {
  const path = fileURLToPath(new URL('../../originals' + url, import.meta.url))
  const original = readFileSync(path)
  const source = inspect(original)
  bytes.original += original.length
  pixels.original += source.width * source.height
  let fallback = original
  const choices = []
  for (const density of [3, 2, 1]) {
    // Cover the 360x320 desktop popup at the default root font size.
    const width = 360 * density
    const height = 320 * density
    const size = `${width}x${height}`
    const candidate = execFileSync('magick', [
      'webp:-', '-resize', size + '^', '-quality', '90', 'webp:-',
    ], { input: original })
    const smaller = candidate.length < fallback.length
    const selected = smaller ? candidate : fallback
    if (density === 3) fallback = selected
    const image = density < 3 && smaller ? url.replace('.webp', `@${density}x.webp`) : url
    choices.unshift(`${image} ${density}x`)

    const result = inspect(selected)
    assert.ok(result.width >= width && result.height >= height, image)
    assert.equal(result.opaque, source.opaque, image)
    assert.ok(Math.abs(result.width - result.height * source.width / source.height) <= 1, image)
    const output = new URL('../../public' + image, import.meta.url)
    if (process.argv.includes('--write') && (density === 3 || smaller)) writeFileSync(output, selected)
    assert.ok(readFileSync(output).equals(selected), `${image} differs from the selected WebP`)

    bytes[`${density}x`] += selected.length
    pixels[`${density}x`] += result.width * result.height
    console.log(image, density, candidate.length, selected.length, cropError(path, selected, size))
    if (smaller && process.argv.includes('--decode')) {
      console.log('  median decode ms (original, candidate)', ...compareDecode(original, selected))
    }
  }
  assert.equal(previewSrcSet(url), choices.join(', '))
}
assert.ok(bytes['1x'] < bytes['2x'] && bytes['2x'] < bytes['3x'] && bytes['3x'] < bytes.original)
console.log({ bytes, pixels })
