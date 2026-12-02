
'use client'

import Image from 'next/image'
import { CATEGORIES } from '@/lib/site'
import { useEffect } from 'react'
const OFFSETS = ['', 'lg:ml-8', 'lg:ml-3']

export function Hero() {
  const pick = (c: string) => window.dispatchEvent(new CustomEvent('portfolio-filter', { detail: c }))
useEffect(() => {
  const section = document.getElementById('inicio')
  if (!section) return
  const calmo = window.matchMedia('(prefers-reduced-motion: reduce)')
if (calmo.matches) return
  const calmo = window.matchMedia('(prefers-reduced-motion: reduce)')
  if (!grande.matches || calmo.matches) return

  const pills = Array.from(section.querySelectorAll<HTMLElement>('.hero-btn'))
  const obstacles = Array.from(section.querySelectorAll<HTMLElement>('.hero-name, .hero-photo'))
  const state = pills.map(() => {
    const angle = Math.random() * Math.PI * 2
    const speed = 35 + Math.random() * 30
    return { x: 0, y: 0, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed }
  })
pills.forEach((p, i) => {
  p.addEventListener('pointerdown', () => {
    const a = Math.random() * Math.PI * 2
    state[i].vx = Math.cos(a) * 450
    state[i].vy = Math.sin(a) * 450
  })
})
  let last = performance.now()
  let frame = 0

  const tick = (now: number) => {
    const dt = Math.min((now - last) / 1000, 0.05)
    last = now
    const bounds = section.getBoundingClientRect()
    const walls = obstacles.map((o) => o.getBoundingClientRect())

    pills.forEach((el, i) => {
      const s = state[i]
      if (el.matches(':hover, :focus-within')) return
      const r = el.getBoundingClientRect()
      const w = r.width
      const h = r.height
      let left = r.left + s.vx * dt
      let top = r.top + s.vy * dt

      if (Math.random() < 0.004) {
        const a = Math.atan2(s.vy, s.vx) + (Math.random() - 0.5) * 1.2
        const v = Math.hypot(s.vx, s.vy)
        s.vx = Math.cos(a) * v
        s.vy = Math.sin(a) * v
      }

      if (left < bounds.left) { left = bounds.left; s.vx = Math.abs(s.vx) }
      if (left + w > bounds.right) { left = bounds.right - w; s.vx = -Math.abs(s.vx) }
      if (top < bounds.top) { top = bounds.top; s.vy = Math.abs(s.vy) }
      if (top + h > bounds.bottom) { top = bounds.bottom - h; s.vy = -Math.abs(s.vy) }

      const hit = (o: DOMRect) => {
        const ox = Math.min(left + w, o.right) - Math.max(left, o.left)
        const oy = Math.min(top + h, o.bottom) - Math.max(top, o.top)
        if (ox <= 0 || oy <= 0) return
        if (ox < oy) {
          const dir = left + w / 2 < (o.left + o.right) / 2 ? -1 : 1
          left += dir * ox
          s.vx = dir * Math.abs(s.vx)
        } else {
          const dir = top + h / 2 < (o.top + o.bottom) / 2 ? -1 : 1
          top += dir * oy
          s.vy = dir * Math.abs(s.vy)
        }
      }
      walls.forEach(hit)
      pills.forEach((other, j) => {
        if (j !== i) hit(other.getBoundingClientRect())
      })

      s.x += left - r.left
      s.y += top - r.top
      el.style.translate = `${s.x}px ${s.y}px`
    })

    frame = requestAnimationFrame(tick)
  }

  frame = requestAnimationFrame(tick)
  return () => {
    cancelAnimationFrame(frame)
    pills.forEach((el) => { el.style.translate = '' })
  }
}, [])
  return (
    <section id="inicio" aria-labelledby="hero-title" className="mx-auto max-w-7xl overflow-x-clip px-4 pb-12 pt-8 md:px-10 md:pb-20 md:pt-16">
      <h1 id="hero-title" className="sr-only">
        Isabel Sisniega, Estudiante de Diseño Digital
      </h1>

      <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-x-3 gap-y-6 lg:grid-cols-[1fr_340px_1fr] lg:gap-8">

        <div className="hero-name col-span-2 lg:col-span-1">
          <p
            aria-hidden="true"
            className="text-[clamp(3rem,14vw,6rem)] font-semibold leading-[0.92] tracking-tight lg:text-[clamp(2.5rem,5vw,5rem)]"
          >
            Isabel
            <br />
            Sisniega
          </p>
          <p className="mt-3 text-base font-medium text-muted-foreground md:mt-5 md:text-2xl">
            Estudiante de Diseño Digital
          </p>
        </div>

        <div className="hero-photo relative isolate aspect-[4/5] w-full max-w-[340px] justify-self-center lg:row-auto">
 
  <Image
    src="/images/retrato-vectorial.jpg.JPG"
    alt="Retrato vectorial de Isabel Sisniega"
    fill
    priority
    sizes="(min-width: 1024px) 340px, 45vw"
    className="object-cover"
  />
</div>

        <ul className="flex flex-col items-start justify-center gap-3 lg:items-start lg:gap-4">
          {CATEGORIES.map((c, i) => (
            <li key={c} className={`hero-btn ${OFFSETS[i] ?? ''}`} style={{ ['--d' as string]: `${0.7 + i * 0.15}s` }}>
              <a
                href="#portfolio"
                onClick={() => pick(c)}
                className="inline-flex max-w-full rounded-full bg-accent px-3 py-2.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-foreground sm:px-5 sm:text-base lg:px-7 lg:py-3.5 lg:text-xl"
              >
                {c}
              </a>
            </li>
          ))}
        </ul>

      </div>
    </section>
  )
}
