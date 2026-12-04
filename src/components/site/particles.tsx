"use client"

import { useEffect, useRef } from "react"
import { landCells, CITIES, LANES } from "@/lib/land"
import { asset } from "@/lib/asset"

type Pt = { x: number; y: number; z: number }
type Shape = Pt[]

/** Deterministic PRNG so the cloud looks identical on every render. */
function rng(seed = 7) {
  let s = seed
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}

/* ---------- silhouettes, sampled from an offscreen canvas ---------- */

const W = 420
const H = 240

type Painter = (c: CanvasRenderingContext2D) => void

const rect = (c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) =>
  c.fillRect(x, y, w, h)
const disc = (c: CanvasRenderingContext2D, x: number, y: number, r: number) => {
  c.beginPath()
  c.arc(x, y, r, 0, Math.PI * 2)
  c.fill()
}
const poly = (c: CanvasRenderingContext2D, pts: [number, number][]) => {
  c.beginPath()
  pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])))
  c.closePath()
  c.fill()
}
const cut = (c: CanvasRenderingContext2D, fn: Painter) => {
  c.globalCompositeOperation = "destination-out"
  fn(c)
  c.globalCompositeOperation = "source-over"
}

const truck: Painter = (c) => {
  rect(c, 30, 58, 270, 100)
  poly(c, [[308, 90], [350, 90], [388, 128], [392, 170], [308, 170]])
  rect(c, 30, 160, 362, 10)
  const wheels = [70, 104, 250, 284, 360]
  wheels.forEach((x) => disc(c, x, 182, 15))
  cut(c, (k) => {
    rect(k, 330, 100, 30, 26)
    wheels.forEach((x) => disc(k, x, 182, 6))
  })
}

const ship: Painter = (c) => {
  poly(c, [[14, 140], [406, 140], [372, 196], [48, 196]])
  for (let i = 0; i < 6; i++)
    for (let j = 0; j < 3; j++) rect(c, 40 + i * 42, 82 + j * 19, 38, 16)
  rect(c, 312, 58, 44, 80)
  rect(c, 322, 30, 14, 28)
  cut(c, (k) => rect(k, 318, 70, 32, 6))
}

const plane: Painter = (c) => {
  c.beginPath()
  c.ellipse(210, 120, 190, 20, 0, 0, Math.PI * 2)
  c.fill()
  poly(c, [[190, 110], [250, 110], [160, 18], [134, 18]])
  poly(c, [[190, 130], [250, 130], [160, 222], [134, 222]])
  poly(c, [[40, 112], [70, 112], [34, 60], [22, 60]])
  poly(c, [[40, 128], [70, 128], [34, 180], [22, 180]])
  disc(c, 395, 120, 8)
}

const lowbed: Painter = (c) => {
  rect(c, 20, 168, 384, 12)
  poly(c, [[20, 168], [60, 120], [110, 120], [110, 168]])
  rect(c, 60, 92, 50, 30)
  const wheels = [80, 250, 280, 310, 340, 370]
  wheels.forEach((x) => disc(c, x, 192, 12))
  rect(c, 150, 96, 190, 50)
  rect(c, 212, 52, 64, 44)
  poly(c, [[340, 100], [372, 108], [380, 160], [340, 160]])
  cut(c, (k) => {
    rect(k, 222, 60, 44, 24)
    wheels.forEach((x) => disc(k, x, 192, 5))
  })
}

const tons: Painter = (c) => {
  c.direction = "ltr"
  c.textAlign = "center"
  c.textBaseline = "middle"
  c.font = '700 200px "Alexandria", system-ui, sans-serif'
  c.fillText("250", 210, 124)
}

const anchorMark = (img: HTMLImageElement | null): Painter => (c) => {
  if (!img?.naturalWidth) return
  const h = 226
  const w = (h * img.naturalWidth) / img.naturalHeight
  c.drawImage(img, 210 - w / 2, 7, w, h)
}

/** Turn a painter into `count` points spread over its filled pixels. */
function sampleShape(
  ctx: CanvasRenderingContext2D,
  paint: Painter,
  count: number,
  rand: () => number,
  scale = 5.6,
): Shape {
  ctx.clearRect(0, 0, W, H)
  ctx.fillStyle = "#fff"
  ctx.strokeStyle = "#fff"
  ctx.save()
  paint(ctx)
  ctx.restore()
  const data = ctx.getImageData(0, 0, W, H).data
  const hits: [number, number][] = []
  for (let y = 0; y < H; y += 2)
    for (let x = 0; x < W; x += 2) if (data[(y * W + x) * 4 + 3] > 120) hits.push([x, y])

  const out: Shape = []
  for (let i = 0; i < count; i++) {
    const p = hits[Math.floor(rand() * hits.length)] ?? [210, 120]
    out.push({
      x: ((p[0] - 210) / W) * scale + (rand() - 0.5) * 0.03,
      y: (-(p[1] - 120) / W) * scale + (rand() - 0.5) * 0.03,
      z: (rand() - 0.5) * 0.35,
    })
  }
  return out
}

/* ---------- component ---------- */

const GLOBE_R = 2.3
const D2R = Math.PI / 180

function onSphere(lon: number, lat: number, r = GLOBE_R): Pt {
  return {
    x: r * Math.cos(lat * D2R) * Math.sin(lon * D2R),
    y: r * Math.sin(lat * D2R),
    z: r * Math.cos(lat * D2R) * Math.cos(lon * D2R),
  }
}

export default function Particles({ step }: { step: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const stepRef = useRef(step)
  stepRef.current = step

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches
    const mobile = innerWidth < 820
    const rand = rng(7)

    // Globe: every land cell, then filler points scattered over the rest of
    // the sphere so the continents read against a faint full globe.
    const all = landCells()
    const land = mobile ? all.filter((_, i) => i % 2 === 0) : all
    const N = land.length + (mobile ? 900 : 2200)

    const globe: Shape = land.map(([lon, lat]) => onSphere(lon, lat))
    while (globe.length < N) {
      const u = rand() * 2 - 1
      const t = rand() * Math.PI * 2
      const s = Math.sqrt(1 - u * u)
      globe.push({ x: GLOBE_R * s * Math.cos(t), y: GLOBE_R * u, z: GLOBE_R * s * Math.sin(t) })
    }
    const landCount = land.length

    const off = document.createElement("canvas")
    off.width = W
    off.height = H
    const octx = off.getContext("2d", { willReadFrequently: true })!
    octx.direction = "ltr"

    const img = new Image()
    img.src = asset("/anchor.png")

    let shapes: (Shape | null)[] = []
    const buildShapes = () => {
      shapes = [
        null,
        sampleShape(octx, anchorMark(img), N, rng(11), 5),
        // Gulf corridor: back to the globe, which is what draws the lanes.
        null,
        sampleShape(octx, truck, N, rng(13)),
        sampleShape(octx, ship, N, rng(17)),
        sampleShape(octx, plane, N, rng(19)),
        sampleShape(octx, lowbed, N, rng(23)),
        sampleShape(octx, tons, N, rng(29), 5.2),
        null,
      ]
    }
    buildShapes()
    img.onload = buildShapes
    if (document.fonts?.ready) document.fonts.ready.then(buildShapes)

    // live particle positions
    const px = new Float32Array(N)
    const py = new Float32Array(N)
    const tone = new Uint8Array(N) // 0 land, 1 filler, 2 amber
    for (let i = 0; i < N; i++) {
      tone[i] = rand() < 0.08 ? 2 : i < landCount ? 0 : 1
      px[i] = canvas.width / 2
      py[i] = canvas.height / 2
    }

    let w = 0
    let h = 0
    const dpr = Math.min(devicePixelRatio || 1, 2)
    const fit = () => {
      const cw = innerWidth
      const ch = innerHeight
      if (cw === w && ch === h) return
      w = cw
      h = ch
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
    }
    fit()

    const mouse = { x: 0, y: 0 }
    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX / innerWidth - 0.5
      mouse.y = e.clientY / innerHeight - 0.5
    }
    addEventListener("pointermove", onMove, { passive: true })

    let t = 0
    let shown = -1
    let blend = 1
    let raf = 0

    const draw = () => {
      raf = requestAnimationFrame(draw)
      fit()
      if (!reduced) t += 0.016

      const cur = stepRef.current
      if (cur !== shown) {
        shown = cur
        blend = 0
      }
      blend = Math.min(1, blend + (reduced ? 1 : 0.02))

      const shape = shapes[cur] ?? null
      const rtl = document.documentElement.dir === "rtl"
      const scale = Math.min(w, h) / (mobile ? 7.4 : 6.2)
      const cx = w / 2 + (mobile ? 0 : (rtl ? -1 : 1) * w * 0.22)
      const cy = h / 2 + (mobile ? -h * 0.14 : 0)

      const ease = blend * blend * (3 - 2 * blend)
      const k = reduced ? 1 : 0.05 + ease * 0.06

      const spin = Math.sin(t * 0.22) * 0.5 - 0.55 + mouse.x * 0.3
      const tilt = 0.62 + mouse.y * 0.1
      const cosS = Math.cos(spin)
      const sinS = Math.sin(spin)
      const cosT = Math.cos(tilt)
      const sinT = Math.sin(tilt)

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)

      // lanes, only while the globe is showing
      if (!shape) {
        const project = (lon: number, lat: number, r = GLOBE_R * 1.004) => {
          const p = onSphere(lon, lat, r)
          const x1 = p.x * cosS + p.z * sinS
          const z1 = -p.x * sinS + p.z * cosS
          const y1 = p.y * cosT - z1 * sinT
          const z2 = p.y * sinT + z1 * cosT
          return { x: cx + x1 * scale, y: cy - y1 * scale, z: z2 }
        }
        ctx.lineWidth = 1.6
        for (const [a, b] of LANES) {
          const A = CITIES[a]
          const B = CITIES[b]
          ctx.beginPath()
          let visible = 0
          for (let s = 0; s <= 24; s++) {
            const f = s / 24
            const lon = A[0] + (B[0] - A[0]) * f
            const lat = A[1] + (B[1] - A[1]) * f
            const lift = Math.sin(f * Math.PI) * 0.18
            const p = project(lon, lat, GLOBE_R * (1.004 + lift))
            if (p.z > -0.2) visible++
            s ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)
          }
          ctx.strokeStyle = `rgba(241,143,25,${visible > 12 ? 0.85 : 0.18})`
          ctx.stroke()
        }
        for (const key of ["amman", "istanbul"] as const) {
          const p = project(...CITIES[key])
          if (p.z < -0.2) continue
          ctx.beginPath()
          ctx.arc(p.x, p.y, key === "amman" ? 5.5 : 4, 0, Math.PI * 2)
          ctx.fillStyle = "#F18F19"
          ctx.fill()
        }
      }

      // particles
      for (let i = 0; i < N; i++) {
        let tx: number
        let ty: number
        let depth = 1

        if (shape) {
          const p = shape[i]
          const x1 = p.x * cosS * 0.35 + p.z * sinS * 0.35 + p.x * 0.65
          tx = cx + x1 * scale * 0.62
          ty = cy - (p.y + (reduced ? 0 : Math.sin(t * 1.4 + i) * 0.02)) * scale * 0.62
        } else {
          const p = globe[i]
          const x1 = p.x * cosS + p.z * sinS
          const z1 = -p.x * sinS + p.z * cosS
          const y1 = p.y * cosT - z1 * sinT
          const z2 = p.y * sinT + z1 * cosT
          tx = cx + x1 * scale
          ty = cy - y1 * scale
          depth = z2 > 0 ? 1 : 0.22
        }

        px[i] += (tx - px[i]) * k
        py[i] += (ty - py[i]) * k

        const base = tone[i] === 2 ? 0.95 : tone[i] === 0 ? 0.85 : 0.3
        const a = base * depth
        if (a < 0.05) continue
        ctx.fillStyle =
          tone[i] === 2 ? `rgba(241,143,25,${a})` : `rgba(190,215,255,${a})`
        const r = tone[i] === 2 ? 1.5 : 1.2
        ctx.fillRect(px[i] - r / 2, py[i] - r / 2, r, r)
      }
    }
    draw()

    return () => {
      cancelAnimationFrame(raf)
      removeEventListener("pointermove", onMove)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] h-full w-full"
    />
  )
}
