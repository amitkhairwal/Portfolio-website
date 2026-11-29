import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { education, links, projects, stack, stats, work } from './data'
import { goTo, reducedMotion, startScroll } from './scroll'
import { ClinicFlowVisual, KilnVisual, LockframeVisual, RelayVisual, ScrawlVisual } from './Visuals'

const visuals: Record<string, () => JSX.Element> = {
  Kiln: KilnVisual,
  ClinicFlow: ClinicFlowVisual,
  Lockframe: LockframeVisual,
  Scrawl: ScrawlVisual,
  Relay: RelayVisual,
}

// three.js is the heavy part, so the page paints before it arrives.
const Reel = lazy(() => import('./scene/Reel'))

function hasWebGL() {
  try {
    return !!document.createElement('canvas').getContext('webgl2')
  } catch {
    return false
  }
}

function useDelhiTime() {
  const fmt = () =>
    new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Asia/Kolkata',
    }).format(new Date())
  const [time, setTime] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 15_000)
    return () => clearInterval(id)
  }, [])
  return time
}

function Intro() {
  const [n, setN] = useState(0)
  const [gone, setGone] = useState(false)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    if (reducedMotion()) {
      root.classList.add('ready')
      setGone(true)
      return
    }
    const t0 = performance.now()
    let raf = 0
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 1100)
      setN(Math.round(k * 100))
      if (k < 1) raf = requestAnimationFrame(tick)
      else {
        setLeaving(true)
        root.classList.add('ready')
        setTimeout(() => setGone(true), 800)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  if (gone) return null
  return (
    <div className={leaving ? 'intro out' : 'intro'} aria-hidden="true">
      <span className="mono">Loading frames</span>
      <b>{String(n).padStart(3, '0')}</b>
      <i style={{ transform: `scaleX(${n / 100})` }} />
    </div>
  )
}

function Cursor() {
  const ring = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    const el = ring.current!
    let x = -100, y = -100, tx = -100, ty = -100, big = false, raf = 0
    const move = (e: PointerEvent) => {
      tx = e.clientX
      ty = e.clientY
      big = !!(e.target as Element).closest('a, .proj')
      el.classList.toggle('big', big)
      el.style.opacity = '1'
    }
    const loop = () => {
      x += (tx - x) * 0.2
      y += (ty - y) * 0.2
      el.style.transform = `translate(${x}px, ${y}px)`
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener('pointermove', move)
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', move)
    }
  }, [])
  return <div className="cursor" ref={ring} aria-hidden="true"><i /></div>
}

function Marquee() {
  const words = ['React', 'TypeScript', 'Node.js', 'Go', 'Electron', 'NATS', 'PostgreSQL', 'Redis', 'FFmpeg', 'HLS']
  const row = words.map((w) => (
    <span key={w}>{w}<b /></span>
  ))
  return (
    <div className="marquee" aria-hidden="true">
      <div>{row}{row}</div>
    </div>
  )
}

function Head({ n, title }: { n: string; title: string }) {
  return (
    <div className="head" data-reveal>
      <span className="mono">({n})</span>
      <h2><span>{title}</span></h2>
    </div>
  )
}

export default function App() {
  const time = useDelhiTime()
  const [webgl] = useState(hasWebGL)

  useEffect(() => startScroll(), [])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }),
      { rootMargin: '0px 0px -8% 0px' },
    )
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const nav = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    goTo(id)
  }

  return (
    <>
      <Intro />
      <Cursor />
      {webgl && (
        <Suspense fallback={null}>
          <Reel />
        </Suspense>
      )}

      <header className="nav">
        <a href="#top" className="logo" onClick={nav('top')} aria-label="Amit Kumar, top">
          <i />
          AK
        </a>
        <nav>
          <a href="#work" onClick={nav('work')}>Work</a>
          <a href="#projects" onClick={nav('projects')}>Projects</a>
          <a href="#stack" onClick={nav('stack')}>Stack</a>
          <a href="#contact" onClick={nav('contact')}>Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-meta mono">
            <span>Full-stack developer</span>
            <span>Delhi, IN {time} IST</span>
          </div>

          <h1>
            <span className="line"><span>Amit</span></span>
            <span className="line"><span>Kumar<b className="dot" /></span></span>
          </h1>

          <div className="hero-foot">
            <p className="lede">
              I build the software around cameras: desktop apps, Go services, edge boards.
              On my own time, video pipelines and real-time tools.
            </p>
            <div className="hud mono">
              {webgl && <span id="frame-count">001 / 036</span>}
              <span>Scroll</span>
            </div>
          </div>
        </section>

        <section className="about">
          <p className="statement" data-reveal>
            Two years at Veya Technologies on a camera-management product, from the UI down to the
            boards it runs on. React and Electron on screen, Node.js and Go behind it, PostgreSQL
            and NATS in the middle.
          </p>
          <dl className="stats">
            {stats.map((s) => (
              <div key={s.n} data-reveal>
                <dt>{s.n}</dt>
                <dd className="mono">{s.label}</dd>
              </div>
            ))}
          </dl>
        </section>

        <Marquee />

        <section id="work">
          <Head n="01" title="Work" />
          <div className="role mono" data-reveal>
            <span>Software Engineer (SDE-1), Veya Technologies, Faridabad</span>
            <span>Jul 2024 to now</span>
          </div>
          <ol className="rows">
            {work.map((w, i) => (
              <li key={w.title} className="row" data-reveal>
                <span className="mono idx">{String(i + 1).padStart(2, '0')}</span>
                <span className="mono tag">{w.tag}</span>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="projects">
          <Head n="02" title="Projects" />
          <ol className="projects">
            {projects.map((p, i) => {
              const Visual = visuals[p.name]
              return (
                <li key={p.name} className="proj" data-reveal>
                  <span className="mono idx">{String(i + 1).padStart(2, '0')}</span>
                  <div className="proj-title">
                    <h3>{p.name}</h3>
                    <span className="mono kind">{p.kind}</span>
                  </div>
                  <div className="proj-vis">{Visual && <Visual />}</div>
                  <div className="proj-body">
                    <p>{p.text}</p>
                    <ul className="chips mono">
                      {p.stack.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                    <div className="proj-links mono">
                      {p.live && (
                        <a href={p.live} target="_blank" rel="noreferrer">Live demo</a>
                      )}
                      <a href={p.code} target="_blank" rel="noreferrer">Source</a>
                    </div>
                  </div>
                </li>
              )
            })}
          </ol>
        </section>

        <section id="stack">
          <Head n="03" title="Stack" />
          <dl className="stack">
            {stack.map((g) => (
              <div key={g.group} className="stack-row" data-reveal>
                <dt className="mono">{g.group}</dt>
                <dd>{g.items.join(', ')}</dd>
              </div>
            ))}
          </dl>

          <div className="edu">
            {education.map((e) => (
              <div key={e.name} className="edu-row mono" data-reveal>
                <span>{e.name}, {e.where}</span>
                <span>{e.when}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="contact">
          <Head n="04" title="Contact" />
          <a className="mail" href={`mailto:${links.email}`} data-reveal>
            {links.email}
          </a>
          <div className="contact-links mono" data-reveal>
            <a href={links.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={links.resume} target="_blank" rel="noreferrer">Resume (PDF)</a>
          </div>
        </section>
      </main>

      <footer className="foot mono">
        <span>Amit Kumar, Delhi</span>
        <span>React, three.js, Lenis</span>
      </footer>
    </>
  )
}
