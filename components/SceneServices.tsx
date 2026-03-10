'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const SERVICES = [
  {
    id: 'danza',
    title: 'Clases de Danza',
    desc: 'Ofrecemos formación en diferentes estilos de danza para niños, jóvenes y adultos. Nuestras clases promueven el desarrollo técnico, la expresión corporal y el fortalecimiento del talento artístico en un ambiente inclusivo y motivador.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 6c2.2 0 4 1.8 4 4s-1.8 4-4 4-4-1.8-4-4 1.8-4 4-4z" />
        <path d="M20 18h8l3 10-5 4v10M24 32l-5-4-3-10" />
        <path d="M14 42l4-6M34 42l-4-6" />
      </svg>
    ),
  },
  {
    id: 'espectaculos',
    title: 'Espectáculos Escénicos',
    desc: 'Producimos y presentamos shows artísticos de alto nivel que combinan danza, teatro y puesta en escena, ideales para eventos culturales, instituciones educativas o celebraciones especiales.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 38h32" />
        <path d="M12 38V18l12-10 12 10v20" />
        <path d="M16 24c2-3 5-3 8 0s6 3 8 0" />
        <circle cx="24" cy="16" r="2" />
      </svg>
    ),
  },
  {
    id: 'eventos',
    title: 'Eventos Culturales',
    desc: 'Diseñamos y organizamos eventos que celebran el arte y la cultura, como festivales, encuentros artísticos, muestras escénicas y actividades comunitarias que promueven la participación y el acceso a las artes.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 4l4 8 9 1.5-6.5 6.5L32 29l-8-4-8 4 1.5-9L11 13.5 20 12z" />
        <path d="M12 36h24M16 42h16" />
      </svg>
    ),
  },
  {
    id: 'acompanamiento',
    title: 'Acompañamientos Artísticos',
    desc: 'Brindamos asesoría y apoyo en procesos creativos, pedagógicos y escénicos para proyectos institucionales, escolares o comunitarios. Nuestro equipo guía y fortalece las iniciativas culturales con enfoque profesional y sensible al contexto.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="24" cy="24" r="16" />
        <path d="M24 14v10l6 6" />
        <path d="M36 8l4-4M12 8L8 4" />
      </svg>
    ),
  },
]

export default function SceneServices() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      const cards = section.querySelectorAll('.service-card')
      gsap.from(cards, {
        y: 50,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
        },
      })
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="scene-services">
      <div className="services-divider" />
      <div className="services-inner">
        <h2 className="services-title">DETRÁS DEL TELÓN</h2>
        <div className="services-grid">
          {SERVICES.map((svc) => (
            <div key={svc.id} className="service-card" data-hover>
              <div className="service-card__icon">{svc.icon}</div>
              <div className="service-card__text">
                <h3 className="service-card__title">{svc.title}</h3>
                <p className="service-card__desc">{svc.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
