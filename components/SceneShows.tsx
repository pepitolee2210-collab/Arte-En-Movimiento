'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useAudioEnabled } from './SoundToggle'

gsap.registerPlugin(ScrollTrigger)

interface ShowVersion {
  name: string
  artists: string
  time: string | null
  price: string
}

interface ShowData {
  id: string
  title: string
  bgClass: string
  glow: string
  desc: string
  note: string
  imagesDesktop: string[]
  imagesMobile: string[]
  audio: string | null
  versions: ShowVersion[]
  particles: string | null
}

const SHOWS: ShowData[] = [
  {
    id: 'mario',
    title: 'Mario Bros',
    bgClass: 'show-card__bg--mario',
    glow: 'rgba(34, 139, 34, 0.4)',
    desc: 'Un show vibrante que combina danza y teatro con tecnología, efectos visuales y artistas en escena. Inspirado en el universo de Mario Bros, este espectáculo transporta al público a un mundo de fantasía, acción y nostalgia, ideal para toda la familia.',
    note: 'Espacios abiertos o cerrados',
    imagesDesktop: [
      '/shows/mario/1-desktop.jpeg',
      '/shows/mario/2-desktop.jpeg',
      '/shows/mario/3-desktop.jpeg',
    ],
    imagesMobile: [
      '/shows/mario/1-mobile.jpeg',
      '/shows/mario/2-mobile.jpeg',
      '/shows/mario/3-mobile.jpeg',
    ],
    audio: '/shows/mario/theme.mp3',
    versions: [
      { name: 'Versión Lite', artists: '7 artistas', time: '25 min', price: '$3.000.000' },
      { name: 'Versión Completa', artists: '14 artistas', time: '45 min', price: '$6.000.000' },
      { name: 'Solo Personajes', artists: 'Por personaje', time: null, price: '$300.000 c/u' },
    ],
    particles: null,
  },
  {
    id: 'coco',
    title: 'Coco El Musical',
    bgClass: 'show-card__bg--coco',
    glow: 'rgba(255, 165, 0, 0.4)',
    desc: 'Inspirado en la reconocida película de Disney, Coco es un emocionante espectáculo escénico que celebra la vida, la familia y las tradiciones. Combina danza, teatro y música en vivo para ofrecer una experiencia llena de color, emoción y cultura. Un show pensado para toda la familia que conecta el arte con el corazón.',
    note: 'Espacios abiertos o cerrados',
    imagesDesktop: [
      '/shows/coco/1-desktop.jpeg',
      '/shows/coco/2-desktop.jpeg',
      '/shows/coco/3-desktop.jpeg',
    ],
    imagesMobile: [
      '/shows/coco/1-mobile.jpeg',
      '/shows/coco/2-mobile.jpeg',
      '/shows/coco/3-mobile.jpeg',
    ],
    audio: '/shows/coco/theme.mp3',
    versions: [
      { name: 'Versión Lite', artists: '9 artistas', time: '25 min', price: '$4.000.000' },
      { name: 'Versión Completa', artists: '18 artistas', time: '55 min', price: '$8.000.000' },
      { name: 'Solo Personajes', artists: 'Por personaje', time: null, price: '$300.000 c/u' },
    ],
    particles: 'petal',
  },
  {
    id: 'teatro',
    title: 'Teatro Negro',
    bgClass: 'show-card__bg--teatro',
    glow: 'rgba(100, 100, 255, 0.4)',
    desc: 'Un espectáculo mágico donde la oscuridad cobra vida. Con 12 artistas invisibles y 6 visibles, objetos flotan, se transforman y se mueven gracias a sorprendentes efectos luminosos. Una experiencia visual única que despierta la imaginación y fascina al público de todas las edades.',
    note: 'Requiere espacio cerrado y oscuro',
    imagesDesktop: [
      '/shows/teatro/1-desktop.jpeg',
      '/shows/teatro/2-desktop.jpeg',
      '/shows/teatro/3-desktop.jpeg',
    ],
    imagesMobile: [
      '/shows/teatro/1-mobile.jpeg',
      '/shows/teatro/2-mobile.jpeg',
      '/shows/teatro/3-mobile.jpeg',
    ],
    audio: '/shows/teatro/theme.mp3',
    versions: [
      { name: 'Versión Completa', artists: '18 artistas', time: '55 min', price: '$8.000.000' },
    ],
    particles: 'light-dot',
  },
  {
    id: 'grinch',
    title: 'El Grinch Navidad',
    bgClass: 'show-card__bg--grinch',
    glow: 'rgba(144, 238, 144, 0.4)',
    desc: 'Un divertido y colorido espectáculo que combina danza y teatro para contar la clásica historia del Grinch con un toque único. Esta puesta en escena llena de ritmo, humor y espíritu navideño está pensada para encantar a toda la familia.',
    note: 'Espacios abiertos o cerrados',
    imagesDesktop: [
      '/shows/grinch/1-desktop.jpeg',
      '/shows/grinch/2-desktop.jpeg',
      '/shows/grinch/3-desktop.jpeg',
    ],
    imagesMobile: [
      '/shows/grinch/1-mobile.jpeg',
      '/shows/grinch/2-mobile.jpeg',
      '/shows/grinch/3-mobile.jpeg',
    ],
    audio: '/shows/grinch/theme.mp3',
    versions: [
      { name: 'Versión Completa', artists: '14 artistas', time: '35 min', price: '$5.000.000' },
      { name: 'Solo Personajes', artists: 'Por personaje', time: null, price: '$300.000 c/u' },
    ],
    particles: 'snowflake',
  },
]

/* ── Particles ── */
function Particles({ type }: { type: string | null }) {
  if (!type) return null
  const count = type === 'light-dot' ? 20 : 12
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className={`particle ${type}`}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${3 + Math.random() * 4}s`,
          }}
        />
      ))}
    </>
  )
}

/**
 * Hook: detects if an element is actually visible on screen.
 * Uses IntersectionObserver which works correctly with both
 * vertical scroll (mobile) AND horizontal GSAP scroll (desktop).
 * ScrollTrigger fails on desktop because it uses vertical positions
 * but cards scroll horizontally.
 */
function useIsVisible(threshold = 0.3) {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return { ref, isVisible }
}

/* ── Ken Burns Slideshow ── */
function Slideshow({
  imagesDesktop,
  imagesMobile,
  showTitle,
  glow,
  isInView,
}: {
  imagesDesktop: string[]
  imagesMobile: string[]
  showTitle: string
  glow: string
  isInView: boolean
}) {
  const [active, setActive] = useState(0)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  const images = isMobile && imagesMobile.length > 0 ? imagesMobile : imagesDesktop

  // Only cycle slides when the card is actually visible on screen
  useEffect(() => {
    if (images.length <= 1 || !isInView) return
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % images.length)
    }, 4500)
    return () => clearInterval(interval)
  }, [images.length, isInView])

  if (images.length === 0) return null

  return (
    <div className={`slideshow ${isInView ? 'slideshow--active' : ''}`}>
      {images.map((src, i) => (
        <div
          key={src}
          className={`slideshow__slide ${i === active ? 'slideshow__slide--active' : ''}`}
          style={{ backgroundImage: `url(${src})` }}
        />
      ))}
      <div className="slideshow__vignette" />

      {/* Mobile: title overlay on the image */}
      <div className="slideshow__title-overlay">
        <h3 style={{ textShadow: `0 0 60px ${glow}, 0 2px 30px rgba(0,0,0,0.8)` }}>
          {showTitle}
        </h3>
      </div>

      {/* Dot indicators */}
      {images.length > 1 && (
        <div className="slideshow__dots">
          {images.map((_, i) => (
            <button
              key={i}
              className={`slideshow__dot ${i === active ? 'slideshow__dot--active' : ''}`}
              onClick={() => setActive(i)}
              aria-label={`Imagen ${i + 1}`}
            />
          ))}
        </div>
      )}

      {/* Image counter */}
      <div className="slideshow__counter">
        {active + 1}/{images.length}
      </div>
    </div>
  )
}

/* ── Show Audio Controller ── */
function ShowAudio({ src, isInView }: { src: string | null; isInView: boolean }) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const { enabled } = useAudioEnabled()

  useEffect(() => {
    if (!src) return
    const audio = new Audio(src)
    audio.loop = true
    audio.volume = 0
    audioRef.current = audio
    return () => {
      audio.pause()
      audio.src = ''
    }
  }, [src])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    if (enabled && isInView) {
      audio.play().catch(() => { /* autoplay blocked */ })
      gsap.to(audio, { volume: 0.35, duration: 1.5, ease: 'power2.out' })
    } else {
      gsap.to(audio, {
        volume: 0,
        duration: 0.8,
        ease: 'power2.in',
        onComplete: () => audio.pause(),
      })
    }
  }, [enabled, isInView])

  return null
}

/* ── Show Card ── */
function ShowCard({ show }: { show: ShowData }) {
  const { ref: cardRef, isVisible: isInView } = useIsVisible(0.3)

  const hasImages = show.imagesDesktop.length > 0 || show.imagesMobile.length > 0

  return (
    <div ref={cardRef} className={`show-card ${hasImages ? 'show-card--has-images' : ''}`} data-hover>
      <ShowAudio src={show.audio} isInView={isInView} />

      <div className={`show-card__bg ${show.bgClass}`}>
        {hasImages ? (
          <Slideshow
            imagesDesktop={show.imagesDesktop}
            imagesMobile={show.imagesMobile}
            showTitle={show.title}
            glow={show.glow}
            isInView={isInView}
          />
        ) : (
          <Particles type={show.particles} />
        )}
      </div>

      {/* Audio playing indicator */}
      {show.audio && isInView && (
        <div className="show-card__audio-indicator">
          <span /><span /><span /><span />
        </div>
      )}

      <div className="show-card__content">
        <h3
          className="show-card__title"
          style={{ textShadow: `0 0 40px ${show.glow}` }}
        >
          {show.title}
        </h3>
        <p className="show-card__desc">{show.desc}</p>
      </div>

      <div className="show-card__pricing">
        {show.versions.map((v) => (
          <div key={v.name} className="playbill">
            <div className="playbill__version">{v.name}</div>
            <span className="playbill__artists">{v.artists}</span>
            {v.time && (
              <span className="playbill__artists" style={{ marginLeft: '0.5rem' }}>
                {v.time}
              </span>
            )}
            <div className="playbill__price">{v.price}</div>
          </div>
        ))}
        {show.note && (
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '0.8rem',
            color: 'var(--stage-cream)',
            opacity: 0.5,
            fontStyle: 'italic',
            marginTop: '0.5rem',
          }}>
            {show.note}
          </p>
        )}
      </div>

      <button className="show-card__cta">Solicitar Cotización</button>
    </div>
  )
}

/* ── Main Scene ── */
export default function SceneShows() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const titleLineRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    const line = titleLineRef.current
    if (!section || !track || !line) return

    const ctx = gsap.context(() => {
      const isMobile = window.innerWidth <= 768

      if (isMobile) {
        track.style.flexDirection = 'column'
      }

      ScrollTrigger.create({
        trigger: section,
        start: 'top 80%',
        onEnter: () => {
          gsap.to(line, { scaleX: 1, duration: 1, ease: 'power2.out' })
        },
      })

      if (!isMobile) {
        const totalScroll = track.scrollWidth - window.innerWidth
        const scrollTween = gsap.to(track, {
          x: -totalScroll,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            pin: true,
            scrub: 1,
            end: () => `+=${totalScroll}`,
            invalidateOnRefresh: true,
          },
        })

        // Entrance animation for each card (desktop only, uses containerAnimation)
        const cards = track.querySelectorAll('.show-card')
        cards.forEach((card) => {
          gsap.from(card, {
            scale: 0.9,
            opacity: 0,
            duration: 1,
            scrollTrigger: {
              trigger: card,
              start: 'left 80%',
              toggleActions: 'play none none reverse',
              containerAnimation: scrollTween,
            },
          })
        })
      } else {
        // Entrance animation for each card (mobile, vertical scroll)
        const cards = track.querySelectorAll('.show-card')
        cards.forEach((card) => {
          gsap.from(card, {
            scale: 0.9,
            opacity: 0,
            duration: 1,
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          })
        })
      }
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="scene-shows">
      <div className="shows-title-wrap">
        <h2 className="shows-title">
          NUESTROS ESPECTÁCULOS
          <span ref={titleLineRef} className="shows-title-line" />
        </h2>
      </div>

      <div ref={trackRef} className="shows-track">
        {SHOWS.map((show) => (
          <ShowCard key={show.id} show={show} />
        ))}
      </div>
    </section>
  )
}
