'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function FloatingLogo() {
  const wrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap) return

    const ctx = gsap.context(() => {
      // Hidden at top, appears after scrolling past entrance
      gsap.set(wrap, { opacity: 0, y: -20 })

      ScrollTrigger.create({
        trigger: document.body,
        start: '300vh top',
        onEnter: () => gsap.to(wrap, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }),
        onLeaveBack: () => gsap.to(wrap, { opacity: 0, y: -20, duration: 0.4 }),
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <div ref={wrapRef} className="floating-logo" data-hover>
      <div className="floating-logo__glow" />
      <Image
        src="/logo.png"
        alt="Arte en Movimiento"
        width={140}
        height={70}
        className="floating-logo__img"
      />
    </div>
  )
}
