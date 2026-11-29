export const links = {
  email: 'amitkhairwal264@gmail.com',
  github: 'https://github.com/amitkhairwal',
  linkedin: 'https://www.linkedin.com/in/amit-kumar-04a6791b0',
  resume: '/Amit_Kumar_Resume.pdf',
}

export const stats = [
  { n: '2+', label: 'years at Veya Technologies' },
  { n: '40%', label: 'less ingestion CPU after a Go rewrite of the frame path' },
  { n: '~4x', label: 'less CPU per camera with RK3588 hardware encode' },
  { n: '3 to 1', label: 'event pipelines merged into one state machine' },
]

export const work = [
  {
    tag: 'Desktop',
    title: 'Camera-management app',
    text: 'React, Redux Toolkit and Electron. Live playback, recordings, USB export and device setup for 25+ camera feeds. The Electron main process, in Node.js, bridges the UI and the backend over IPC. Fixed a bug that stopped playback after 6 streams and shipped the app as a .deb with an mpv player.',
  },
  {
    tag: 'Realtime',
    title: 'Status without polling',
    text: 'Camera status arrives over NATS and is pushed to the React UI through IPC, so the screen stays current without polling. A separate Next.js client gives browser access to the same cameras.',
  },
  {
    tag: 'Go',
    title: '40% less CPU',
    text: 'The ingestion service converted every frame to RGBA and encoded JPEGs with the Go standard library. Removing the conversion and moving to libjpeg-turbo took it from 138.8% to 83.8% CPU on 3 cameras, with the race detector clean.',
  },
  {
    tag: 'Edge',
    title: 'Decode and encode on the VPU',
    text: 'RTSP decode and JPEG encode moved onto the RK3588 VPU through FFmpeg rkmpp and RGA. 5-camera ingestion went from 127% to 84% CPU, and per-camera CPU from 38.9% to 9.8%. A config flag switches back to software.',
  },
  {
    tag: 'ONVIF',
    title: 'Camera services in Go',
    text: 'Go microservices for ONVIF Profile S/T cameras with H.265, exposing 10+ operations (credentials, encoder settings, discovery, metadata, network) as NATS topics. Also an ingestion service that provisions cameras over NATS, cross-compiled for ARM64 boards.',
  },
  {
    tag: 'State',
    title: 'One entity state machine',
    text: 'Object detection, face recognition and ONVIF events now feed one entity-tracking state machine (entry, active, inactive), replacing three implementations. A face tracker votes over the last 5 frames so identities stop swapping.',
  },
  {
    tag: 'Python',
    title: 'Face recognition and reports',
    text: 'Put a Python face-recognition engine on the React client as a live overlay and tuned it to stop cross-identification. Built the Python Jira reports (sprint velocity, worklogs, QA lag) that Jenkins runs every sprint, fixing worklog totals by paging past Jira\'s 20-entry limit.',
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
  {
    name: 'Kiln',
    kind: 'Self-service compute API',
    text: 'Sign up, pick a plan and launch an instance, and a real Docker container starts behind it with its own CPU and memory limits and a private network per user. Every state change is a validated transition in an append-only event log, and hourly billing is worked out from that log. A worker keeps containers matching what was asked for, so a killed container is back in about four seconds. The instance limit and Idempotency-Key handling hold under concurrent requests, and the tests fail if the locking is removed.',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker', 'React', 'WebSocket'],
    code: 'https://github.com/amitkhairwal/Kiln',
  },
  {
    name: 'ClinicFlow',
    kind: 'Clinic intake on FHIR and HL7',
    text: 'Front desk registers patients and books appointments, clinicians add intake notes, and an admin reads the audit log. Patients and appointments live on a FHIR R4 server. Phone numbers and notes stay in the app database, encrypted. It takes HL7 v2 ADT messages over HTTP into FHIR Patient and Encounter and replies with an ACK, and a repeated message is applied once. A SMART on FHIR launch (OAuth2 with PKCE) opens a chart from an EHR, tried against the public SMART sandbox. Patient names are kept out of logs, with a test that checks it. Demo data only, and not HIPAA compliant.',
    stack: ['Python', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'FHIR', 'HL7 v2', 'SMART on FHIR', 'React', 'TypeScript'],
    live: 'https://clinicflow-web-w37h.onrender.com',
    code: 'https://github.com/amitkhairwal/Clinicflow',
  },
]

export const stack = [
  { group: 'Languages', items: ['TypeScript', 'JavaScript', 'Go', 'Python', 'SQL'] },
  { group: 'Frontend', items: ['React', 'Next.js', 'Redux Toolkit', 'Electron', 'Canvas API', 'HTML5', 'CSS3', 'Tailwind CSS'] },
  { group: 'Backend', items: ['Node.js', 'Express.js', 'FastAPI', 'SQLAlchemy', 'REST APIs', 'PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'NATS', 'Socket.IO', 'BullMQ', 'gRPC', 'AWS S3', 'Yjs'] },
  { group: 'Tooling', items: ['End-to-end testing', 'Git', 'Bitbucket', 'Jenkins', 'Docker', 'CI/CD', 'Postman', 'Webpack', 'Chrome DevTools', 'FFmpeg', 'OpenCV', 'RK3588 VPU (RKMPP, RGA)', 'ARM64 cross-compilation'] },
  { group: 'Protocols', items: ['REST', 'FHIR R4', 'HL7 v2', 'SMART on FHIR', 'OAuth2', 'WebSocket', 'GraphQL', 'HTTP', 'ONVIF', 'HLS', 'RTSP', 'WebRTC', 'H.264/H.265'] },
]

export const education = [
  { name: 'B.Tech, Computer Science and Engineering', where: 'SGT University, Gurgaon', when: '2016 to 2020' },
  { name: 'Full Stack Web Development', where: 'Masai School', when: 'Jan to Jul 2024' },
]
