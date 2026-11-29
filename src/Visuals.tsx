// One panel per project. Scrawl is the real site. Lockframe and Relay are
// diagrams of how a job moves, drawn in the page's own style (the Lockframe
// live page is only a login screen and the Relay instance is asleep).

type Box = { x: number; y: number; w: number; label: string; hot?: boolean }

function Boxes({ items }: { items: Box[] }) {
  return (
    <>
      {items.map((b) => (
        <g key={b.label + b.x + b.y}>
          <rect x={b.x} y={b.y} width={b.w} height={44} className={b.hot ? 'bx hot' : 'bx'} />
          <text x={b.x + b.w / 2} y={b.y + 27} textAnchor="middle" className="bt">
            {b.label}
          </text>
        </g>
      ))}
    </>
  )
}

function Dot({ path, dur, begin = '0s' }: { path: string; dur: string; begin?: string }) {
  return (
    <circle r="4" className="flow-dot">
      <animateMotion dur={dur} begin={begin} repeatCount="indefinite" path={path} />
    </circle>
  )
}

export function LockframeVisual() {
  const main = 'M120 192 H150 M254 192 H292 M476 192 H500 M604 192 H632'
  return (
    <figure className="vis">
      <svg viewBox="0 0 780 360" role="img" aria-label="Lockframe job flow: upload, probe, three parallel encodes, finalize, understand">
        <g className="ln">
          <path d="M96 192 H132" />
          <path d="M236 192 H262 M262 90 V294 M262 90 H300 M262 192 H300 M262 294 H300" />
          <path d="M424 90 H452 V192 M424 192 H452 M424 294 H452 V192 M452 192 H500" />
          <path d="M604 192 H640" />
        </g>
        <Boxes
          items={[
            { x: 20, y: 170, w: 76, label: 'UPLOAD' },
            { x: 132, y: 170, w: 104, label: 'PROBE' },
            { x: 300, y: 68, w: 124, label: 'ENCODE 1', hot: true },
            { x: 300, y: 170, w: 124, label: 'ENCODE 2', hot: true },
            { x: 300, y: 272, w: 124, label: 'ENCODE 3', hot: true },
            { x: 500, y: 170, w: 104, label: 'FINALIZE' },
            { x: 640, y: 170, w: 120, label: 'UNDERSTAND' },
          ]}
        />
        <Dot path={main} dur="5s" />
        <Dot path="M262 192 V90 H300 M424 90 H452 V192" dur="5s" begin="1.2s" />
        <Dot path="M262 192 V294 H300 M424 294 H452 V192" dur="5s" begin="1.5s" />
        <text x="20" y="344" className="cap">one encode job per rendition, run in parallel</text>
      </svg>
      <figcaption className="mono">BullMQ / 4 queues / idempotent job ids</figcaption>
    </figure>
  )
}

export function RelayVisual() {
  return (
    <figure className="vis">
      <svg viewBox="0 0 780 360" role="img" aria-label="Relay run flow: trigger, http request, filter, delay, with a Postgres job queue underneath">
        <g className="ln">
          <path d="M120 100 H152 M276 100 H308 M432 100 H464 M588 100 H620" />
          <path d="M70 122 V220 M214 122 V220 M370 122 V220 M526 122 V220" className="dash" />
        </g>
        <Boxes
          items={[
            { x: 20, y: 78, w: 100, label: 'TRIGGER' },
            { x: 152, y: 78, w: 124, label: 'HTTP', hot: true },
            { x: 308, y: 78, w: 124, label: 'FILTER' },
            { x: 464, y: 78, w: 124, label: 'DELAY' },
            { x: 620, y: 78, w: 120, label: 'HTTP', hot: true },
          ]}
        />
        <rect x="20" y="220" width="720" height="100" className="bx" />
        <text x="36" y="246" className="cap">jobs (Postgres)</text>
        {[
          ['run 41', 'http', 'running'],
          ['run 41', 'delay', 'wait 5s'],
          ['run 42', 'filter', 'queued'],
        ].map(([r, n, s], i) => (
          <g key={i}>
            <text x="36" y={272 + i * 18} className="row-t">{r}</text>
            <text x="150" y={272 + i * 18} className="row-t">{n}</text>
            <text x="260" y={272 + i * 18} className={i === 0 ? 'row-t hotc' : 'row-t'}>{s}</text>
          </g>
        ))}
        <text x="500" y="272" className="row-t">SELECT ... FOR UPDATE</text>
        <text x="500" y="290" className="row-t">SKIP LOCKED</text>
        <Dot path="M70 100 H152 M276 100 H308 M432 100 H464 M588 100 H620" dur="6s" />
      </svg>
      <figcaption className="mono">how a run moves (diagram, not live data)</figcaption>
    </figure>
  )
}

export function ScrawlVisual() {
  return (
    <figure className="vis shot">
      <img src="/shots/scrawl.png" alt="Scrawl landing page with a live drawing board" loading="lazy" />
      <figcaption className="mono">scrawl-nyhd.onrender.com</figcaption>
    </figure>
  )
}

export function KilnVisual() {
  return (
    <figure className="vis shot">
      <img src="/shots/kiln.png" alt="Kiln dashboard listing running instances with plan, status and CPU" loading="lazy" />
      <figcaption className="mono">dashboard, run locally with Docker Compose</figcaption>
    </figure>
  )
}

export function ClinicFlowVisual() {
  return (
    <figure className="vis shot">
      <img src="/shots/clinicflow.png" alt="ClinicFlow patient page with a booked appointment" loading="lazy" />
      <figcaption className="mono">front desk view, demo patient only</figcaption>
    </figure>
  )
}
