import { useSyncExternalStore } from 'react'

// Theme and motion live as classes on <html>, set before first paint by the
// inline script in index.html. These hooks read and change them.
const listeners = new Set()
const notify = () => listeners.forEach((fn) => fn())

const save = (key, value) => {
  try {
    localStorage.setItem(key, value)
  } catch {
    // Storage can be blocked. The choice still applies to this page view.
  }
}

const read = (key) => {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

function applyTheme(dark) {
  const root = document.documentElement
  root.classList.add('theme-switching')
  root.classList.toggle('dark', dark)
  root.style.colorScheme = dark ? 'dark' : 'light'
  getComputedStyle(root).color // Flush styles so the switch does not animate every colour.
  root.classList.remove('theme-switching')
  notify()
}

function subscribe(fn) {
  listeners.add(fn)
  const media = matchMedia('(prefers-color-scheme: dark)')
  const onSystem = () => {
    const saved = read('theme')
    if (saved !== 'light' && saved !== 'dark') applyTheme(media.matches)
  }
  const onStorage = (e) => {
    if (e.key === 'theme') applyTheme(e.newValue === 'dark' || (e.newValue !== 'light' && media.matches))
  }
  media.addEventListener('change', onSystem)
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(fn)
    media.removeEventListener('change', onSystem)
    window.removeEventListener('storage', onStorage)
  }
}

const hasClass = (name) => () => document.documentElement.classList.contains(name)
const onServer = () => false

/** @returns {[boolean, () => void]} */
export function useDarkMode() {
  const dark = useSyncExternalStore(subscribe, hasClass('dark'), onServer)
  const toggle = () => {
    save('theme', dark ? 'light' : 'dark')
    applyTheme(!dark)
  }
  return [dark, toggle]
}

/** @returns {[boolean, () => void]} */
export function useMotionPaused() {
  const paused = useSyncExternalStore(subscribe, hasClass('motion-paused'), onServer)
  const toggle = () => {
    save('motion', paused ? 'running' : 'paused')
    document.documentElement.classList.toggle('motion-paused', !paused)
    notify()
  }
  return [paused, toggle]
}
