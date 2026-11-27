export const links = {
  email: 'amitkhairwal264@gmail.com',
  github: 'https://github.com/amitkhairwal',
  linkedin: 'https://www.linkedin.com/in/amit-kumar-04a6791b0',
  resume: '/Amit_Kumar_Resume.pdf',
}

export const stats = [
  { n: '2+', label: 'years at Veya Technologies' },
  { n: '10+', label: 'camera feeds in the desktop app' },
  { n: '~10%', label: 'off API response time with indexes and query rewrites' },
  { n: '3 to 1', label: 'event pipelines merged into one state machine' },
]

export const work = [
  {
    tag: 'Desktop',
    title: 'Camera-management app',
    text: 'React, Redux Toolkit and Electron. Live playback and setup for 10+ camera feeds. The Electron main process, written in Node.js, handles IPC between the renderer and the backend services, the app lifecycle and native OS integration.',
  },
  {
    tag: 'Realtime',
    title: 'Status without polling',
    text: 'The Node.js layer subscribes to status events over NATS and forwards them to the React UI through IPC, so the interface stays in sync without polling anything.',
  },
  {
    tag: 'Web',
    title: 'Browser camera app',
    text: 'A separate Next.js application for browser access to camera workflows. Its UI and implementation are their own, not a port of the Electron app.',
  },
  {
    tag: 'Backend',
    title: 'Faster queries',
    text: 'New indexes and restructured PostgreSQL queries cut average API response time by about 10%.',
  },
  {
    tag: 'Go',
    title: 'ONVIF services',
    text: 'Go microservices for ONVIF cameras: discovery, PTZ control, encoder settings and multi-stream. Also an ingestion service, written from scratch, that provisions cameras dynamically over NATS.',
  },
  {
    tag: 'Edge',
    title: 'Face recognition on RK3588',
    text: 'Integrated a face-recognition engine as a live React overlay and tuned its decode path on RK3588 edge hardware (VPU). Cross-compiled the Go services and deployed them to ARM64 boards.',
  },
  {
    tag: 'State',
    title: 'One entity state machine',
    text: 'Object detection, face recognition and ONVIF events now feed one shared entity-tracking state machine. It replaced three separate implementations.',
  },
]

export type Project = {
  name: string
  kind: string
  text: string
  stack: string[]
  live?: string
  code: string
}

export const projects: Project[] = [
  {
    name: 'Lockframe',
    kind: 'Video platform for course content',
    text: 'Resumable uploads go straight to S3 in parts, with a SHA-256 check on each part. An FFmpeg worker on a BullMQ queue builds adaptive HLS, one encode job per rendition (1.88x faster with 4 workers in my benchmark). Lectures are AES-128 encrypted with rotating keys, short-lived tokens, one device per viewer and a moving watermark. Also resume, Groq transcripts, chapters, search with cited answers and per-viewer analytics.',
    stack: ['React', 'TypeScript', 'Node.js', 'Fastify', 'MongoDB', 'Redis', 'BullMQ', 'FFmpeg', 'HLS'],
    live: 'https://lockframe.onrender.com',
    code: 'https://github.com/amitkhairwal/lockframe',
  },
  {
    name: 'Scrawl',
    kind: 'Real-time collaborative whiteboard',
    text: 'Pens, shapes, text, live cursors and room links, drawn on plain Canvas 2D with no drawing library. Yjs over Socket.IO merges edits without conflicts, and clients swap state vectors on reconnect so offline work is never lost. A hand-written renderer repaints only the changed region and keeps a 5000-object board under 33 ms a frame. Sync and end-to-end tests, Redis rate limiting, Docker Compose, deployed on Render.',
    stack: ['React', 'Node.js', 'Socket.IO', 'Yjs', 'MongoDB', 'Redis', 'Canvas 2D'],
    live: 'https://scrawl-nyhd.onrender.com',
    code: 'https://github.com/amitkhairwal/scrawl',
  },
  {
    name: 'Relay',
    kind: 'Workflow automation builder',
    text: 'Wire triggers and steps (HTTP requests, filters, transforms, delays) together on a canvas, then run them. Postgres is the job queue, using SELECT ... FOR UPDATE SKIP LOCKED, with retries, delays and a Redis wake-up so a run starts without waiting for the next poll. Every run keeps what each step sent and what came back.',
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Docker'],
    code: 'https://github.com/amitkhairwal/Relay',
  },
]

export const stack = [
  { group: 'Languages', items: ['TypeScript', 'JavaScript', 'Go', 'SQL'] },
  { group: 'Frontend', items: ['React', 'Next.js', 'Redux Toolkit', 'Electron', 'Canvas API', 'HTML5', 'CSS3', 'Tailwind CSS'] },
  { group: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs', 'PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'NATS', 'Socket.IO', 'BullMQ'] },
  { group: 'Tooling', items: ['End-to-end testing', 'Git', 'Bitbucket', 'Jenkins', 'Docker', 'CI/CD', 'Postman', 'Webpack', 'Chrome DevTools', 'FFmpeg'] },
  { group: 'Protocols', items: ['REST', 'WebSocket', 'GraphQL', 'HTTP', 'ONVIF', 'HLS'] },
]

export const education = [
  { name: 'B.Tech, Computer Science and Engineering', where: 'SGT University, Gurgaon', when: '2016 to 2020' },
  { name: 'Full Stack Web Development', where: 'Masai School', when: 'Jan to Jul 2024' },
]
