'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function SceneFooter() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const curtainsRef = useRef<HTMLDivElement>(null)
  const finRef = useRef<HTMLDivElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const curtains = curtainsRef.current
    const fin = finRef.current
    const headline = headlineRef.current
    if (!section || !curtains || !fin || !headline) return

    const ctx = gsap.context(() => {
      const isMobile = window.innerWidth <= 768

      if (!isMobile) {
        // Headline spotlight hover — desktop only
        const onMove = (e: MouseEvent) => {
          const rect = headline.getBoundingClientRect()
          const x = e.clientX - rect.left
          const y = e.clientY - rect.top
          headline.style.textShadow = `
            ${(x - rect.width / 2) * 0.05}px ${(y - rect.height / 2) * 0.05}px 30px rgba(212,168,83,0.3),
            0 0 60px rgba(212,168,83,0.15)
          `
        }
        headline.addEventListener('mousemove', onMove)

        // Magnetic social icons — desktop only
        const icons = section.querySelectorAll('.social-icon')
        icons.forEach((icon) => {
          const el = icon as HTMLElement
          const onIconMove = (e: MouseEvent) => {
            const rect = el.getBoundingClientRect()
            const cx = rect.left + rect.width / 2
            const cy = rect.top + rect.height / 2
            const dist = Math.sqrt((e.clientX - cx) ** 2 + (e.clientY - cy) ** 2)

            if (dist < 100) {
              const pullX = (e.clientX - cx) * 0.3
              const pullY = (e.clientY - cy) * 0.3
              gsap.to(el, { x: pullX, y: pullY, duration: 0.3, ease: 'power2.out' })
            } else {
              gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' })
            }
          }
          window.addEventListener('mousemove', onIconMove)
        })
      } else {
        // Mobile: static golden glow on headline
        headline.style.textShadow = '0 0 40px rgba(212,168,83,0.2), 0 0 80px rgba(212,168,83,0.1)'
      }

      // Closing curtains at page bottom
      const leftCurtain = curtains.querySelector('.footer-curtain--left')
      const rightCurtain = curtains.querySelector('.footer-curtain--right')

      ScrollTrigger.create({
        trigger: section,
        start: 'bottom 110%',
        end: 'bottom bottom',
        scrub: 1,
        onUpdate: (self) => {
          const p = self.progress
          curtains.style.opacity = String(p > 0.1 ? 1 : 0)
          if (leftCurtain) (leftCurtain as HTMLElement).style.transform = `translateX(${(1 - p) * -100}%)`
          if (rightCurtain) (rightCurtain as HTMLElement).style.transform = `translateX(${(1 - p) * 100}%)`
          fin.style.opacity = String(p > 0.7 ? (p - 0.7) / 0.3 : 0)
        },
      })

    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <>
      <section ref={sectionRef} className="scene-footer">
        <div className="footer-logo">
          <Image
            src="/logo.png"
            alt="Arte en Movimiento"
            width={220}
            height={110}
            className="footer-logo__img"
          />
        </div>

        <h2 ref={headlineRef} className="footer-headline" data-hover>
          ¿LISTO PARA EL SHOW?
        </h2>

        <div className="footer-contact">
          <div className="footer-contact__item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            Avenida 30 de agosto #27-47, Piso 2, Pereira, Risaralda
          </div>
          <div className="footer-contact__item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
            </svg>
            <a href="tel:+573113583566">311 358 3566</a>
            <span style={{ opacity: 0.4 }}>|</span>
            <a href="tel:+573016896767">301 689 6767</a>
          </div>
          <div className="footer-contact__item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
            <a href="https://www.instagram.com/arteenmovimiento_arem" target="_blank" rel="noopener noreferrer">@arteenmovimiento_arem</a>
          </div>
          <div className="footer-contact__item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
            </svg>
            <a href="https://www.facebook.com/funarteenmovimiento" target="_blank" rel="noopener noreferrer">@funarteenmovimiento</a>
          </div>
        </div>

        <div className="footer-socials">
          <a href="https://www.instagram.com/arteenmovimiento_arem" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Instagram" data-hover>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </a>
          <a href="https://www.facebook.com/funarteenmovimiento" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Facebook" data-hover>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
            </svg>
          </a>
          <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="TikTok" data-hover>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 12a4 4 0 104 4V4a5 5 0 005 5" />
            </svg>
          </a>
        </div>

        <p style={{ fontFamily: 'var(--font-mono), Space Mono, monospace', fontSize: '0.75rem', color: 'rgba(242,232,213,0.4)', letterSpacing: '0.1em' }}>
          &copy; 2026 Fundación Cultural Arte en Movimiento — Pereira, Colombia
        </p>
      </section>

      {/* Closing curtains */}
      <div ref={curtainsRef} className="footer-curtains">
        <div className="footer-curtain footer-curtain--left" />
        <div className="footer-curtain footer-curtain--right" />
      </div>
      <div ref={finRef} className="footer-fin">FIN... POR AHORA</div>
    </>
  )
}
