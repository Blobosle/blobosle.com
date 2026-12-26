import { useRef, useState } from 'react'
import { usePhoto } from './usePhoto'

const sliders = [
  { name: 'intensity', label: 'Nostalgic flash intensity', value: 65 },
  { name: 'sharpen', label: 'Detail / sharpening', value: 35 },
  { name: 'grain', label: 'Film grain', value: 18 },
  { name: 'vignette', label: 'Vignette', value: 28 },
]

function today() {
  const date = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${date.getFullYear()}.${pad(date.getMonth() + 1)}.${pad(date.getDate())}`
}

export default function DigitalCamera() {
  const { canvas, ...camera } = usePhoto()
  const file = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)
  const [stamp, setStamp] = useState(today)

  return (
    <div className="min-h-screen bg-camera font-camera text-sm/camera text-ink">
      <title>Benji's Digital Camera</title>
      <header className="flex items-center justify-between gap-3.5 px-5 pt-6 pb-3">
        <h1 className="flex items-center gap-2.5 text-[22px] font-bold tracking-[0.3px]">
          <span className="size-2.5 rounded-full bg-accent shadow-light" />
          Benji's Digital Camera
        </h1>
        <p className="text-xs/camera text-muted">
          Upload a photo → get a higher‑res version with that classic point‑and‑shoot flash vibe.
        </p>
      </header>

      <main className="mx-auto grid max-w-[1100px] grid-cols-1 gap-4.5 px-5 pt-2.5 pb-10 [@media(width>980px)]:grid-cols-[360px_1fr]">
        <form
          className="camera-card"
          noValidate
          onSubmit={event => {
            event.preventDefault()
            camera.process(new FormData(event.currentTarget))
          }}
        >
          <label className="camera-label" htmlFor="file">Upload image</label>
          <input
            className="hidden" id="file" ref={file} type="file" accept="image/*"
            onChange={event => {
              camera.load(event.currentTarget.files?.[0])
              event.currentTarget.value = ''
            }}
          />
          <button
            type="button" id="drop" data-dragging={dragging || undefined}
            className="w-full cursor-pointer rounded-display border-2 border-dashed border-edge bg-slate-50 p-4.5 text-center text-muted
                       motion-safe:transition motion-safe:duration-200 data-dragging:border-accent data-dragging:inset-ring-4 data-dragging:inset-ring-accent/30"
            onClick={() => file.current?.click()}
            onDragOver={event => {
              event.preventDefault()
              setDragging(true)
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={event => {
              event.preventDefault()
              setDragging(false)
              camera.load(event.dataTransfer.files[0])
            }}
          >
            <strong>Click to choose</strong> or drag &amp; drop a photo here
            <span className="camera-tip mt-1.5 block">JPG, PNG, WebP. Processed entirely in your browser.</span>
          </button>

          <div className="mt-3 grid gap-3.5">
            <div>
              <label className="camera-label" htmlFor="scale">Upscale amount</label>
              <select id="scale" name="scale" className="camera-field" defaultValue="2">
                <option value="1.5">1.5× (gentle)</option>
                <option value="2">2×</option>
                <option value="3">3×</option>
                <option value="4">4×</option>
              </select>
            </div>
            <div className="camera-row">
              <div>
                <label className="camera-label" htmlFor="maxdim">Max output dimension (px)</label>
                <input className="camera-field" id="maxdim" name="maxdim" type="number" min="512" step="1" defaultValue="4096" />
              </div>
              <button className="camera-button" id="processBtn" disabled={!camera.canProcess}>Process</button>
            </div>

            {sliders.map(({ name, label, value }) => (
              <div key={name}>
                <label className="camera-label" htmlFor={name}>{label}</label>
                <input className="camera-slider" id={name} name={name} type="range" min="0" max="100" defaultValue={value} />
              </div>
            ))}

            <div>
              <label className="camera-label">
                <input className="size-4.5 align-[-3px] accent-accent" id="stampOn" name="stampOn" type="checkbox" defaultChecked />
                {' '}Add date stamp
              </label>
              <div className="camera-row">
                <input
                  className="camera-field" id="stampText" name="stampText" type="text" aria-label="Date stamp text"
                  value={stamp} onChange={event => setStamp(event.currentTarget.value)}
                />
                <button className="camera-button" type="button" id="setToday" onClick={() => setStamp(today())}>Today</button>
              </div>
              <p className="camera-tip">Tip: Old cams used formats like <code>2025.08.11</code> or <code>11 08 '25</code>.</p>
            </div>

            <div className="camera-row">
              <div>
                <label className="camera-label" htmlFor="quality">Export quality (JPEG)</label>
                <input
                  className="camera-slider" id="quality" name="quality" type="range" min="50" max="100" defaultValue="92"
                  onChange={event => camera.changeQuality(event.currentTarget.valueAsNumber)}
                />
              </div>
              <a
                className="camera-button border-action from-[#3b82f6] to-accent text-white"
                id="download" download="upscaled_nostalgic.jpg" href={camera.downloadURL} rel="noopener"
                aria-disabled={!camera.downloadURL}
                onClick={event => {
                  if (camera.downloadURL && !('download' in HTMLAnchorElement.prototype)) {
                    event.preventDefault()
                    window.open(camera.downloadURL, '_blank', 'noopener')
                  }
                }}
              >Download</a>
            </div>
            <p className="camera-tip">On iOS, the image may open in a new tab; long‑press to Save Image.</p>
          </div>
        </form>

        <section className="camera-card grid h-full min-h-[520px] min-w-0 grid-cols-1 grid-rows-[auto_1fr_auto] gap-2.5">
          <div className="flex flex-wrap gap-3 text-xs/camera text-muted">
            <div className="camera-pill" id="inMeta">Input: {camera.input}</div>
            <div className="camera-pill" id="outMeta">Output: {camera.output}</div>
            <div className="camera-pill" id="hint" role="status">{camera.hint}</div>
          </div>
          <canvas
            className="size-full rounded-display border border-frame bg-[#eef2f7] shadow-preview"
            ref={canvas} id="outCanvas" width="800" height="520" aria-label="Processed image preview"
          />
          <button
            className="camera-button justify-self-end" id="resetBtn"
            onClick={() => {
              camera.reset()
              setStamp(today())
            }}
          >Reset</button>
        </section>
      </main>

      <footer className="mt-4.5 text-center text-xs/camera text-muted">
        All processing happens in your local browser 🌱 -benji
      </footer>
    </div>
  )
}
