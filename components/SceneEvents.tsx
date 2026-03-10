'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const EVENTS = [
  {
    id: 'supernational',
    className: 'event-block--supernational',
    stat: '1,500+',
    statSuffix: ' BAILARINES',
    countTo: 1500,
    name: 'SUPERNATIONAL',
    desc: 'Competencia internacional de danza urbana que reúne a más de 1.500 bailarines durante tres días de espectáculo y formación.',
    badge: null,
  },
  {
    id: 'open-dance',
    className: 'event-block--open-dance',
    stat: null,
    countTo: null,
    name: 'Open Dance',
    desc: 'Encuentro regional que impulsa el crecimiento de bailarines y academias locales.',
    badge: null,
  },
  {
    id: 'ritmo',
    className: 'event-block--ritmo',
    stat: null,
    countTo: null,
    name: 'Festival Ritmo Oriental',
    desc: 'Evento especializado en danza árabe que celebra la cultura y la técnica de este arte.',
    badge: null,
  },
  {
    id: 'hhi',
    className: 'event-block--hhi',
    stat: null,
    countTo: null,
    name: 'Hip Hop International Colombia',
    desc: 'Competencia clasificatoria para el mundial de hip hop en Estados Unidos.',
    badge: 'CLASIFICATORIO MUNDIAL',
  },
]

export default function SceneEvents() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)
  const counterRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const line = lineRef.current
    const counter = counterRef.current
    if (!section || !line) return

    const ctx = gsap.context(() => {
      // Horizontal line expand from center
      gsap.to(line, {
        scaleX: 1,
        duration: 1.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
        },
      })

      // Block stagger entrance
      const blocks = section.querySelectorAll('.event-block')
      gsap.from(blocks, {
        y: 60,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
        },
      })

      // Counter animation for SUPERNATIONAL
      if (counter) {
        const obj = { val: 0 }
        gsap.to(obj, {
          val: 1500,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: counter,
            start: 'top 85%',
          },
          onUpdate: () => {
            counter.textContent = `${Math.round(obj.val).toLocaleString('es-CO')}+`
          },
        })
      }
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="scene-events">
      <div
        ref={lineRef}
        className="events-line"
        style={{ transformOrigin: 'center' }}
      />
      <h2 className="events-title">PLATAFORMAS QUE MUEVEN AL MUNDO</h2>

      <div className="events-grid">
        {EVENTS.map((ev) => (
          <div key={ev.id} className={`event-block ${ev.className}`} data-hover>
            {ev.countTo ? (
              <div className="event-block__stat">
                <span ref={counterRef}>0</span>
                <span>{ev.statSuffix}</span>
              </div>
            ) : null}

            <h3 className="event-block__name">{ev.name}</h3>
            <p className="event-block__desc">{ev.desc}</p>

            {ev.badge && <span className="event-block__badge">{ev.badge}</span>}
          </div>
        ))}
      </div>
    </section>
  )
}
