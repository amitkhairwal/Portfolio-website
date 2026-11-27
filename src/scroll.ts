import Lenis from 'lenis'

// Read by the 3D scene every frame, so it lives outside React state.
export const view = { progress: 0, px: 0, py: 0 }

export const reducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

let lenis: Lenis | null = null

function onScroll() {
  const y = window.scrollY
  const max = document.documentElement.scrollHeight - window.innerHeight
  view.progress = max > 0 ? Math.min(1, y / max) : 0
  // The reel is the hero. Past it, it sits back so the text stays readable.
  const fade = Math.min(1, y / (window.innerHeight * 0.9))
  document.documentElement.toggleAttribute('data-scrolled', y > 40)
  document.documentElement.style.setProperty('--scene', String(1 - fade * 0.74))
}

export function startScroll() {
  const onMove = (e: PointerEvent) => {
    view.px = (e.clientX / window.innerWidth) * 2 - 1
    view.py = (e.clientY / window.innerHeight) * 2 - 1
  }
  window.addEventListener('pointermove', onMove)
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()

  let raf = 0
  if (!reducedMotion()) {
    lenis = new Lenis({ lerp: 0.09 })
    const loop = (t: number) => {
      lenis!.raf(t)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
  }

  return () => {
    cancelAnimationFrame(raf)
    lenis?.destroy()
    lenis = null
    window.removeEventListener('pointermove', onMove)
    window.removeEventListener('scroll', onScroll)
  }
}

export function goTo(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  if (lenis) lenis.scrollTo(el, { offset: -56 })
  else el.scrollIntoView()
}
