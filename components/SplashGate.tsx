'use client'

import { useState, useEffect, useRef } from 'react'
import { enableAudio } from './SoundToggle'

export default function SplashGate() {
  const [visible, setVisible] = useState(true)
  const [exiting, setExiting] = useState(false)
  const [ready, setReady] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  // Stagger entrance animation
  useEffect(() => {
    const timer = setTimeout(() => setReady(true), 300)
    return () => clearTimeout(timer)
  }, [])

  function handleEnter() {
    if (exiting) return
    enableAudio()
    setExiting(true)
    // After splash curtains open, trigger entrance curtains
    setTimeout(() => {
      window.dispatchEvent(new Event('splash-entered'))
      setVisible(false)
    }, 1100)
  }

  if (!visible) return null

  return (
    <div
      ref={containerRef}
      className={`splash-gate ${ready ? 'splash-gate--ready' : ''} ${exiting ? 'splash-gate--exiting' : ''}`}
      onClick={handleEnter}
    >
      {/* Left curtain */}
      <div className="splash-gate__curtain splash-gate__curtain--left" />
      {/* Right curtain */}
      <div className="splash-gate__curtain splash-gate__curtain--right" />

      {/* Spotlight cone */}
      <div className="splash-gate__spotlight" />

      {/* Content */}
      <div className="splash-gate__content">
        {/* Logo */}
        <div className="splash-gate__logo">
          <img src="/logo.png" alt="Arte en Movimiento" />
        </div>

        {/* Tagline */}
        <p className="splash-gate__tagline">
          Fundación Cultural
        </p>

        {/* Divider */}
        <div className="splash-gate__divider" />

        {/* Invitation text */}
        <h1 className="splash-gate__title">
          Bienvenido al<br />
          <span>Espectáculo</span>
        </h1>

        {/* Enter button */}
        <button className="splash-gate__enter" onClick={handleEnter} data-hover>
          <svg className="splash-gate__enter-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="5 3 19 12 5 21 5 3" />
          </svg>
          <span>Entrar al Mundo Mágico</span>
        </button>

        <p className="splash-gate__hint">
          Toca para comenzar con sonido
        </p>
      </div>

      {/* Floating particles for atmosphere */}
      <div className="splash-gate__particles">
        {Array.from({ length: 20 }).map((_, i) => (
          <span
            key={i}
            className="splash-gate__particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
              animationDuration: `${4 + Math.random() * 6}s`,
              opacity: 0.2 + Math.random() * 0.4,
              width: `${2 + Math.random() * 4}px`,
              height: `${2 + Math.random() * 4}px`,
            }}
          />
        ))}
      </div>
    </div>
  )
}
