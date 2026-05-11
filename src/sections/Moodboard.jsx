import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useTheme } from '../App'

// One editorial image tile
function Tile({ src, fallback, alt, style, parallaxOffset = 0, delay = 0, caption }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`${-parallaxOffset}%`, `${parallaxOffset}%`])

  return (
    <motion.div
      ref={ref}
      style={{
        position: 'relative', overflow: 'hidden',
        borderRadius: 4, ...style,
      }}
      initial={{ opacity: 0, scale: 0.97 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {/* Fallback background */}
      <div style={{ position: 'absolute', inset: 0, background: fallback }} />
      {/* Real image */}
      <motion.div
        style={{
          position: 'absolute', inset: '-10%',
          backgroundImage: `url(${src})`,
          backgroundSize: 'cover', backgroundPosition: 'center',
          y,
        }}
      />
      {/* Soft vignette */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.08) 0%, transparent 40%, transparent 60%, rgba(0,0,0,0.3) 100%)',
        pointerEvents: 'none',
      }} />
      {/* Caption */}
      {caption && (
        <div style={{
          position: 'absolute', bottom: 10, left: 12,
          fontSize: 9.5, letterSpacing: '0.1em', textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.55)', fontWeight: 400,
          fontFamily: 'var(--sans)',
        }}>{caption}</div>
      )}
    </motion.div>
  )
}

export default function Moodboard() {
  const { dark } = useTheme()

  const bg = dark ? '#0f0e0c' : '#f5f2ec'
  const textColor = dark ? '#e8e5df' : '#1c1917'
  const subColor = dark ? 'rgba(232,229,223,0.45)' : 'rgba(28,25,23,0.4)'

  return (
    <section style={{
      background: bg,
      padding: 'clamp(80px,10vw,140px) clamp(24px,8vw,120px)',
      position: 'relative', overflow: 'hidden',
      transition: 'background 0.5s',
    }}>
      {/* Section label */}
      <motion.div
        style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: subColor, fontWeight: 300, marginBottom: 24 }}
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
      >
        01 — Passions
      </motion.div>

      {/* Editorial heading */}
      <div style={{ marginBottom: 56, maxWidth: 600 }}>
        <div style={{ overflow: 'hidden' }}>
          <motion.h2
            style={{
              fontFamily: 'var(--serif)', fontWeight: 400, fontStyle: 'italic',
              fontSize: 'clamp(28px,3.8vw,48px)',
              color: textColor, letterSpacing: '-0.01em', lineHeight: 1.2,
            }}
            initial={{ y: '110%' }} whileInView={{ y: 0 }} viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 100, damping: 22 }}
          >
            Curiosity beyond the screen.
          </motion.h2>
        </div>
        <motion.p
          style={{
            fontFamily: 'var(--sans)', fontWeight: 300, fontSize: 'clamp(13px,1.2vw,15px)',
            color: subColor, lineHeight: 1.75, marginTop: 14,
          }}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.7 }}
        >
          Films. Music. Sports. Art. Each shapes the way I design.
        </motion.p>
      </div>

      {/* Editorial asymmetric grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '2fr 1.2fr 1.5fr',
        gridTemplateRows: 'auto auto',
        gap: 10,
      }}>
        {/* Large: Film */}
        <Tile
          src="/films.jpg"
          fallback="linear-gradient(160deg, #1a1a2e 0%, #0d1117 100%)"
          alt="Films"
          caption="Films — Storytelling"
          parallaxOffset={5}
          delay={0}
          style={{
            gridColumn: '1 / 2',
            gridRow: '1 / 3',
            height: 'clamp(300px,40vw,480px)',
          }}
        />

        {/* Top-right: Music */}
        <Tile
          src="/music.jpg"
          fallback="linear-gradient(160deg, #2d1140 0%, #180828 100%)"
          alt="Music"
          caption="Music — Atmosphere"
          parallaxOffset={8}
          delay={0.08}
          style={{ height: 'clamp(130px,17vw,200px)' }}
        />

        {/* Sports: tall right column */}
        <Tile
          src="/sports.jpg"
          fallback="linear-gradient(180deg, #081a08 0%, #0d2a0d 50%, #040f04 100%)"
          alt="Sports"
          caption="Sports — Discipline"
          parallaxOffset={6}
          delay={0.12}
          style={{
            gridColumn: '3 / 4',
            gridRow: '1 / 3',
            height: 'clamp(300px,40vw,480px)',
          }}
        />

        {/* Bottom-middle: Art */}
        <Tile
          src="/art.jpg"
          fallback="linear-gradient(160deg, #1a1208 0%, #2a1e0a 100%)"
          alt="Art"
          caption="Art — Expression"
          parallaxOffset={7}
          delay={0.16}
          style={{ height: 'clamp(130px,17vw,200px)' }}
        />
      </div>

      {/* Floating editorial text overlay */}
      <motion.div
        style={{
          marginTop: 32,
          display: 'flex', justifyContent: 'flex-end',
          fontFamily: 'var(--serif)', fontStyle: 'italic', fontWeight: 400,
          fontSize: 'clamp(13px,1.1vw,15px)',
          color: subColor, letterSpacing: '0.01em',
        }}
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        "The best ideas come from living fully outside your craft."
      </motion.div>
    </section>
  )
}
