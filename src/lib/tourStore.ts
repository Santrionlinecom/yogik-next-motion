'use client'
import { useSyncExternalStore } from 'react'

// Status tur (aktif/disembunyikan) dibagi antara tombol di header dan pemandu.
const KEY = 'lm-tur'
const listeners = new Set<() => void>()
let state: boolean | null = null

function read(): boolean {
  if (state !== null) return state
  try {
    state = localStorage.getItem(KEY) !== 'off'
  } catch {
    state = true
  }
  return state
}

export function setTour(on: boolean) {
  state = on
  try {
    localStorage.setItem(KEY, on ? 'on' : 'off')
  } catch {}
  listeners.forEach((l) => l())
}

function subscribe(l: () => void) {
  listeners.add(l)
  return () => listeners.delete(l)
}

export function useTour(): boolean {
  return useSyncExternalStore(subscribe, read, () => true)
}
