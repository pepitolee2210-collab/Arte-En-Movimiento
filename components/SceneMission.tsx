'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { splitWords } from '@/lib/text-utils'

gsap.registerPlugin(ScrollTrigger)

const VALUES = [
  { name: 'Inclusión', desc: 'El arte como espacio para todos, sin distinción' },
  { name: 'Creatividad', desc: 'Expresión auténtica y pensamiento innovador' },
  { name: 'Compromiso Social', desc: 'Impacto real en comunidades a través del arte' },
  { name: 'Pasión por el Arte', desc: 'Las artes escénicas como motor de transformación' },
  { name: 'Respeto', desc: 'Valoramos las diferencias y el trabajo de cada persona' },
]

export default function SceneMission() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLParagraphElement>(null)
  const valuesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const textEl = textRef.current
    const valuesEl = valuesRef.current
    if (!section || !textEl || !valuesEl) return

    const ctx = gsap.context(() => {
      // Split mission text into words
      const words = splitWords(textEl)

      // Scroll-driven word reveal (karaoke effect)
      gsap.to(words, {
        color: 'var(--stage-cream)',
        stagger: 0.05,
        ease: 'none',
        scrollTrigger: {
          trigger: textEl,
          start: 'top 70%',
          end: 'bottom 40%',
          scrub: true,
        },
      })

      // Value orbs entrance + float
      const orbs = valuesEl.querySelectorAll('.value-orb')
      gsap.from(orbs, {
        y: 40,
        opacity: 0,
        scale: 0.8,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: valuesEl,
          start: 'top 80%',
        },
      })

      // Gentle infinite float
      orbs.forEach((orb, i) => {
        gsap.to(orb, {
          y: '-=10',
          duration: 3,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          delay: i * 0.5,
        })
      })
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="scene-mission">
      <h2 style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
        color: 'var(--spotlight-gold)',
        textAlign: 'center',
        marginBottom: '2rem',
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
      }}>
        Misión
      </h2>
      <p ref={textRef} className="mission-text">
        Impulsar el desarrollo artístico y cultural de niños, jóvenes y adultos
        a través de la formación en danza, teatro y música, creando espacios
        inclusivos que transforman vidas y fortalecen el talento a nivel local,
        regional y nacional.
      </p>

      <div style={{
        maxWidth: '800px',
        margin: '0 auto 6rem',
        textAlign: 'center',
      }}>
        <h2 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
          color: 'var(--spotlight-gold)',
          marginBottom: '1.5rem',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
        }}>
          Visión
        </h2>
        <p style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 'clamp(1rem, 2vw, 1.25rem)',
          lineHeight: 1.7,
          color: 'var(--stage-cream)',
          opacity: 0.85,
        }}>
          Ser una plataforma reconocida a nivel nacional e internacional por
          visibilizar, conectar e impulsar el trabajo de artistas escénicos,
          generando impacto social y proyección cultural desde las comunidades.
        </p>
      </div>

      <div ref={valuesRef} className="values-wrap">
        {VALUES.map((v) => (
          <div key={v.name} className="value-orb">
            <span className="value-orb__name">{v.name}</span>
            <span className="value-orb__desc">{v.desc}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
