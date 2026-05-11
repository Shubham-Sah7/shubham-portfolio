import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useTheme } from '../App'

// Film grain SVG filter component
function FilmGrain() {
  return (
    <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 3 }}>
      <filter id="fg">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="4" stitchTiles="stitch">
          <animate attributeName="seed" values="0;50" dur="0.25s" repeatCount="indefinite" />
        </feTurbulence>
        <feColorMatrix type="saturate" values="0" />
        <feBlend in="SourceGraphic" mode="overlay" />
      </filter>
      <rect width="100%" height="100%" filter="url(#fg)" opacity="0.055" />
    </svg>
  )
}

// Floating poster card
function Poster({ title, genre, color, delay, angle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, rotate: angle - 2 }}
      whileInView={{ opacity: 1, y: 0, rotate: angle }}
      viewport={{ once: true }}
      transition={{ type: 'spring', stiffness: 100, damping: 20, delay }}
      whileHover={{ y: -8, rotate: 0, scale: 1.04, zIndex: 20 }}
      style={{
        width: 100, flexShrink: 0,
        aspectRatio: '2/3',
        borderRadius: 8,
        background: color,
        border: '1px solid rgba(255,255,255,0.1)',
        boxShadow: '0 12px 40px rgba(0,0,0,0.5)',
        position: 'relative', overflow: 'hidden',
        cursor: 'default',
      }}
    >
      {/* Film strip holes */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, display: 'flex', justifyContent: 'space-around', padding: 4 }}>
        {[0, 1, 2].map(i => (
          <div key={i} style={{ width: 8, height: 6, borderRadius: 2, background: 'rgba(0,0,0,0.4)' }} />
        ))}
      </div>
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '20px 8px 8px',
        background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)' }}>
        <div style={{ fontSize: 9, fontWeight: 600, color: 'rgba(255,255,255,0.9)', lineHeight: 1.3 }}>{title}</div>
        <div style={{ fontSize: 8, color: 'rgba(255,255,255,0.45)', marginTop: 2 }}>{genre}</div>
      </div>
    </motion.div>
  )
}

const POSTERS = [
  { title: 'A Big Bold\nBeautiful Journey', genre: 'Romance', color: 'linear-gradient(160deg,#1a2a4a,#2d4a8a)', angle: -2 },
  { title: 'All of You', genre: 'Drama', color: 'linear-gradient(160deg,#1a1a1a,#2a2a2a)', angle: 1.5 },
  { title: 'Avatar:\nFire and Ash', genre: 'Sci-Fi', color: 'linear-gradient(160deg,#1a0a0a,#4a1510)', angle: -1 },
  { title: 'Black Phone 2', genre: 'Horror', color: 'linear-gradient(160deg,#0a0a12,#1a1a2a)', angle: 2 },
  { title: 'Downton Abbey:\nThe Grand Finale', genre: 'Drama', color: 'linear-gradient(160deg,#1a1208,#3a2a10)', angle: -1.5 },
  { title: 'Frankenstein', genre: 'Horror', color: 'linear-gradient(160deg,#080e14,#122030)', angle: 1 },
  { title: 'Jay Kelly', genre: 'Drama', color: 'linear-gradient(160deg,#121212,#1e1e1e)', angle: -2.5 },
  { title: 'Kiss of the\nSpider Woman', genre: 'Thriller', color: 'linear-gradient(160deg,#0a0a0a,#1a0a14)', angle: 2 },
  { title: 'One Battle\nAfter Another', genre: 'Action', color: 'linear-gradient(160deg,#1a0a00,#3a1800)', angle: -1 },
]

export default function Films() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const stripX = useTransform(scrollYProgress, [0, 1], [0, -80])

  return (
    <section
      ref={ref}
      style={{
        background: '#0e0d0b',
        padding: 'clamp(80px,10vw,140px) 0',
        position: 'relative', overflow: 'hidden',
      }}
    >
      <FilmGrain />

      {/* Vignette */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none',
        background: 'radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.6) 100%)',
      }} />

      {/* Background image */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        backgroundImage: 'url(/films.jpg)',
        backgroundSize: 'cover', backgroundPosition: 'center',
        opacity: 0.04, filter: 'saturate(0)',
      }} />

      <div style={{ position: 'relative', zIndex: 4 }}>
        {/* Header */}
        <div style={{ padding: '0 clamp(24px,8vw,120px)', marginBottom: 48 }}>
          <motion.div
            style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(232,229,223,0.3)', fontWeight: 300, marginBottom: 20 }}
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          >
            02 — Films
          </motion.div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 560 }}>
            <div style={{ overflow: 'hidden' }}>
              <motion.h2
                style={{
                  fontFamily: 'var(--serif)', fontWeight: 400, fontStyle: 'italic',
                  fontSize: 'clamp(36px, 5.5vw, 68px)',
                  color: '#e8e5df', letterSpacing: '-0.01em', lineHeight: 1.1,
                }}
                initial={{ y: '110%' }} whileInView={{ y: 0 }} viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 100, damping: 22, delay: 0.1 }}
              >
                Films.
              </motion.h2>
            </div>
            <motion.p
              style={{
                fontFamily: 'var(--sans)', fontWeight: 300, fontSize: 'clamp(14px,1.3vw,16px)',
                color: 'rgba(232,229,223,0.5)', lineHeight: 1.75, letterSpacing: '0.01em',
              }}
              initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.7 }}
            >
              Films influence how I think about storytelling, pacing, and emotion.
              <br />Great cinema is great design — every frame is a decision.
            </motion.p>
          </div>
        </div>

        {/* Poster strip */}
        <div style={{ overflow: 'hidden', paddingBottom: 8 }}>
          <motion.div
            style={{
              display: 'flex', gap: 16, paddingLeft: 'clamp(24px,8vw,120px)',
              paddingRight: 40, x: stripX,
            }}
          >
            {POSTERS.map((p, i) => (
              <Poster key={i} {...p} delay={i * 0.04} />
            ))}
            {/* Duplicate for visual density */}
            {POSTERS.slice(0, 4).map((p, i) => (
              <Poster key={`d${i}`} {...p} delay={i * 0.04 + 0.36} />
            ))}
          </motion.div>
        </div>

        {/* Quote */}
        <motion.div
          style={{
            padding: '32px clamp(24px,8vw,120px) 0',
            fontFamily: 'var(--serif)', fontStyle: 'italic', fontWeight: 400,
            fontSize: 'clamp(13px,1.2vw,15px)',
            color: 'rgba(232,229,223,0.28)',
            letterSpacing: '0.02em',
          }}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          "Every frame is a decision."
        </motion.div>
      </div>
    </section>
  )
}
