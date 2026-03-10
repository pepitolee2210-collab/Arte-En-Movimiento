'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

/** Global audio state shared across shows */
let globalAudioEnabled = false
const listeners = new Set<(enabled: boolean) => void>()

function notifyListeners(enabled: boolean) {
  globalAudioEnabled = enabled
  listeners.forEach((fn) => fn(enabled))
}

export function enableAudio() {
  notifyListeners(true)
}

export function useAudioEnabled() {
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    setEnabled(globalAudioEnabled)
    listeners.add(setEnabled)
    return () => { listeners.delete(setEnabled) }
  }, [])

  const toggle = useCallback(() => {
    notifyListeners(!globalAudioEnabled)
  }, [])

  return { enabled, toggle }
}

export default function SoundToggle() {
  const { enabled, toggle } = useAudioEnabled()
  const btnRef = useRef<HTMLButtonElement>(null)

  return (
    <button
      ref={btnRef}
      onClick={toggle}
      className="sound-toggle"
      aria-label={enabled ? 'Silenciar audio' : 'Activar audio'}
      data-hover
    >
      <div className={`sound-toggle__ring ${enabled ? 'sound-toggle__ring--active' : ''}`} />
      {enabled ? (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <path d="M15.54 8.46a5 5 0 010 7.07" />
          <path d="M19.07 4.93a10 10 0 010 14.14" />
        </svg>
      ) : (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <line x1="23" y1="9" x2="17" y2="15" />
          <line x1="17" y1="9" x2="23" y2="15" />
        </svg>
      )}
    </button>
  )
}
