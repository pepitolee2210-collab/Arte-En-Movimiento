'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0
    if (isTouchDevice) {
      dot.style.display = 'none'
      ring.style.display = 'none'
      return
    }

    const xDot = gsap.quickTo(dot, 'left', { duration: 0.15, ease: 'power3' })
    const yDot = gsap.quickTo(dot, 'top', { duration: 0.15, ease: 'power3' })
    const xRing = gsap.quickTo(ring, 'left', { duration: 0.5, ease: 'power3' })
    const yRing = gsap.quickTo(ring, 'top', { duration: 0.5, ease: 'power3' })

    const onMouseMove = (e: MouseEvent) => {
      xDot(e.clientX)
      yDot(e.clientY)
      xRing(e.clientX)
      yRing(e.clientY)
    }

    const hoverTargets = 'a, button, [data-hover], .playbill, .service-card, .social-icon, .event-block'

    const onMouseOver = (e: Event) => {
      const target = e.target as HTMLElement
      if (target.closest(hoverTargets)) {
        document.body.classList.add('cursor-hover')
      }
    }

    const onMouseOut = (e: Event) => {
      const target = e.target as HTMLElement
      if (target.closest(hoverTargets)) {
        document.body.classList.remove('cursor-hover')
      }
    }

    window.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mouseover', onMouseOver)
    document.addEventListener('mouseout', onMouseOut)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseover', onMouseOver)
      document.removeEventListener('mouseout', onMouseOut)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  )
}
