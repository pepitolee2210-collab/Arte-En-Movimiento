'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function SceneEntrance() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const pinnedRef = useRef<HTMLDivElement>(null)
  const curtainLeftRef = useRef<HTMLDivElement>(null)
  const curtainRightRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const taglineRef = useRef<HTMLParagraphElement>(null)
  const spotlightRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const pinned = pinnedRef.current
    const curtainL = curtainLeftRef.current
    const curtainR = curtainRightRef.current
    const logo = logoRef.current
    const glow = glowRef.current
    const tagline = taglineRef.current
    const spotlight = spotlightRef.current

    if (!section || !pinned || !curtainL || !curtainR || !logo || !glow || !tagline || !spotlight) return

    const isMobile = window.innerWidth <= 768

    // Initial states — curtains closed, content hidden
    gsap.set(curtainL, { x: 0, y: 0 })
    gsap.set(curtainR, { x: 0, y: 0 })
    gsap.set(logo, { opacity: 0, scale: 0.6, y: 30 })
    gsap.set(glow, { opacity: 0, scale: 0.3 })
    gsap.set(tagline, { opacity: 0, y: 20 })

    // Auto-play entrance timeline when splash gate finishes
    function playEntrance() {
      const tl = gsap.timeline()

      // Curtains open
      if (isMobile) {
        tl.to(curtainL, { y: '-100%', duration: 1.4, ease: 'power2.inOut' }, 0)
          .to(curtainR, { y: '100%', duration: 1.4, ease: 'power2.inOut' }, 0)
      } else {
        tl.to(curtainL, { x: '-55vw', duration: 1.4, ease: 'power2.inOut' }, 0)
          .to(curtainR, { x: '55vw', duration: 1.4, ease: 'power2.inOut' }, 0)
      }

      // Glow pulses in behind logo
      tl.to(glow, {
        opacity: 1,
        scale: 1,
        duration: 0.8,
        ease: 'power2.out',
      }, 0.6)

      // Logo dramatic entrance
      tl.to(logo, {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.7,
        ease: 'back.out(1.7)',
      }, 0.8)

      // Tagline fades in below
      tl.to(tagline, { opacity: 1, y: 0, duration: 0.5 }, 1.2)

      // After entrance, start infinite glow pulse
      tl.call(() => {
        gsap.to(glow, {
          scale: 1.15,
          opacity: 0.6,
          duration: 2,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        })
      })
    }

    // Listen for splash gate completion
    const onSplashDone = () => playEntrance()
    window.addEventListener('splash-entered', onSplashDone)

    // Spotlight cursor follow — desktop only
    let removeMouse: (() => void) | undefined
    if (!isMobile) {
      const xSpot = gsap.quickTo(spotlight, 'left', { duration: 0.3, ease: 'power3' })
      const ySpot = gsap.quickTo(spotlight, 'top', { duration: 0.3, ease: 'power3' })
      const onMove = (e: MouseEvent) => {
        xSpot(e.clientX)
        ySpot(e.clientY)
      }
      window.addEventListener('mousemove', onMove)
      removeMouse = () => window.removeEventListener('mousemove', onMove)
    }

    return () => {
      window.removeEventListener('splash-entered', onSplashDone)
      removeMouse?.()
    }
  }, [])

  return (
    <section ref={sectionRef} className="scene-entrance">
      <div ref={pinnedRef} className="entrance-pinned">
        <div ref={curtainLeftRef} className="curtain curtain--left" />
        <div ref={curtainRightRef} className="curtain curtain--right" />

        <div className="entrance-content">
          {/* Radial glow behind logo */}
          <div ref={glowRef} className="logo-glow" />

          {/* Logo */}
          <div ref={logoRef} className="logo-entrance">
            <Image
              src="/logo.png"
              alt="Arte en Movimiento — Fundación Cultural"
              width={600}
              height={300}
              priority
              className="logo-entrance__img"
            />
          </div>

          <p ref={taglineRef} className="entrance-tagline">
            Donde el arte transforma vidas
          </p>
        </div>

        <div ref={spotlightRef} className="spotlight" />
      </div>
    </section>
  )
}
