import homeUrl from '../assets/music/home.mp3'
import projectsUrl from '../assets/music/projects.mp3'
import supportUrl from '../assets/music/support.mp3'

// One quiet loop per section. Nothing downloads until the visitor turns music on.
const TRACKS = { home: homeUrl, projects: projectsUrl, support: supportUrl }

// Each file is a 9 second loop with a quarter second of overlap at both ends, so
// this window repeats without a click whatever padding the MP3 decoder leaves in.
const LOOP_START = 0.1
const LOOP_LENGTH = 9
const SECTION_FADE = 0.9
const SWITCH_FADE = 0.25

const listeners = new Set()
const voices = {}
let context
let master
let loading
let suspendTimer
let on = false
let mounted = false
let section = 'home'

function currentSection() {
  const middle = window.innerHeight / 2
  const reached = (id) => {
    const el = document.getElementById(id)
    return Boolean(el) && el.getBoundingClientRect().top <= middle
  }
  if (reached('support')) return 'support'
  return reached('about') ? 'projects' : 'home'
}

const fade = (gain, value, seconds) => gain.gain.setTargetAtTime(value, context.currentTime, seconds)

function mix() {
  for (const name in voices) fade(voices[name], name === section ? 1 : 0, SECTION_FADE)
}

async function loadTrack(name) {
  if (voices[name]) return
  const response = await fetch(TRACKS[name])
  if (!response.ok) throw new Error(`Music failed to load: ${response.status}`)
  const buffer = await context.decodeAudioData(await response.arrayBuffer())
  const source = new AudioBufferSourceNode(context, {
    buffer,
    loop: true,
    loopStart: LOOP_START,
    loopEnd: LOOP_START + LOOP_LENGTH,
  })
  const gain = new GainNode(context, { gain: 0 })
  source.connect(gain).connect(master)
  source.start(0, LOOP_START)
  voices[name] = gain
  mix()
}

async function loadAll() {
  // The section on screen comes first, so sound starts as soon as possible.
  await loadTrack(section)
  await Promise.all(Object.keys(TRACKS).map(loadTrack))
}

function setOn(value) {
  on = value
  listeners.forEach((fn) => fn())
}

function update() {
  if (!context) return
  clearTimeout(suspendTimer)
  if (on && mounted && !document.hidden) {
    context.resume().catch(() => {})
    fade(master, 1, SWITCH_FADE)
    mix()
  } else {
    fade(master, 0, SWITCH_FADE)
    suspendTimer = setTimeout(() => context.suspend(), SWITCH_FADE * 6000)
  }
}

export function toggleMusic() {
  setOn(!on)
  if (on) {
    try {
      // Browsers only allow sound that starts from a click, so this stays synchronous.
      if (!context) {
        context = new AudioContext()
        master = new GainNode(context, { gain: 0 })
        master.connect(context.destination)
      }
    } catch {
      setOn(false)
      return
    }
    section = currentSection()
    loading ??= loadAll().catch(() => {
      loading = undefined
      // Keep playing if this section's track made it. Otherwise show music as off.
      if (!voices[section]) {
        setOn(false)
        update()
      }
    })
  }
  update()
}

/** Follows scrolling while the landing page is on screen. Returns a cleanup function. */
export function followSections() {
  const observer = new IntersectionObserver(
    () => {
      const next = currentSection()
      if (next === section) return
      section = next
      if (context) mix()
    },
    { rootMargin: '-50% 0px -50% 0px' }
  )
  for (const id of ['about', 'support']) {
    const el = document.getElementById(id)
    if (el) observer.observe(el)
  }
  mounted = true
  section = currentSection()
  document.addEventListener('visibilitychange', update)
  update()

  return () => {
    observer.disconnect()
    document.removeEventListener('visibilitychange', update)
    mounted = false
    update()
  }
}

export function subscribeMusic(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

export const isMusicOn = () => on
