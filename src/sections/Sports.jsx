import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useTheme } from '../App'

export default function Sports() {
  const ref = useRef(null)
  const { dark } = useTheme()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['4%', '-4%'])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])

  return (
    <section
      ref={ref}
      style={{
        position: 'relative', overflow: 'hidden',
        height: 'clamp(480px,70vh,700px)',
        display: 'flex', alignItems: 'flex-end',
      }}
    >
      {/* CSS fallback — pitch atmosphere */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(180deg, #040e04 0%, #071507 40%, #0a1e0a 60%, #040e04 100%)',
      }} />
      {/* Grass line texture */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.12,
        backgroundImage: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.06) 0px, transparent 1px, transparent 28px)',
      }} />
      {/* Pitch markings */}
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.08 }} preserveAspectRatio="none">
        <ellipse cx="50%" cy="50%" rx="22%" ry="40%" fill="none" stroke="white" strokeWidth="1.5" />
        <circle cx="50%" cy="50%" r="2%" fill="none" stroke="white" strokeWidth="1.5" />
        <line x1="0" y1="50%" x2="100%" y2="50%" stroke="white" strokeWidth="1" />
      </svg>
      {/* Full-bleed image — on top of fallback */}
      <motion.div style={{
        position: 'absolute', inset: '-12%',
        backgroundImage: 'url(/sports.jpg)',
        backgroundSize: 'cover', backgroundPosition: 'center 40%',
        y: imgY,
        filter: dark ? 'saturate(0.7) contrast(1.1)' : 'saturate(0.9)',
      }} />

      {/* Gradient overlay — from bottom */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.35) 50%, rgba(0,0,0,0.1) 100%)',
      }} />

      {/* Side gradient */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to right, rgba(0,0,0,0.5) 0%, transparent 60%)',
      }} />

      {/* Dynamic scan lines overlay */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px)',
      }} />

      {/* Content */}
      <motion.div
        style={{
          position: 'relative', zIndex: 2,
          padding: 'clamp(24px,8vw,120px)',
          paddingBottom: 'clamp(40px,6vw,72px)',
          y: textY,
          width: '100%',
          maxWidth: 580,
        }}
      >
        <motion.div
          style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', fontWeight: 300, marginBottom: 18 }}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
        >
          04 — Sports
        </motion.div>

        <div style={{ overflow: 'hidden', marginBottom: 14 }}>
          <motion.h2
            style={{
              fontFamily: 'var(--serif)', fontWeight: 700,
              fontSize: 'clamp(40px,6vw,80px)',
              color: '#fff', letterSpacing: '-0.02em', lineHeight: 1.0,
            }}
            initial={{ y: '110%' }} whileInView={{ y: 0 }} viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 100, damping: 22 }}
          >
            Sports.
          </motion.h2>
        </div>

        <motion.p
          style={{
            fontFamily: 'var(--sans)', fontWeight: 300, fontSize: 'clamp(14px,1.3vw,17px)',
            color: 'rgba(255,255,255,0.6)', lineHeight: 1.75, maxWidth: 420,
          }}
          initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.7 }}
        >
          Sports keeps me disciplined, competitive, and sharp.
          <br />The same drive I bring to the field, I bring to the product.
        </motion.p>

        {/* Tags */}
        <motion.div
          style={{ display: 'flex', gap: 8, marginTop: 22, flexWrap: 'wrap' }}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          {['Football ⚽', 'Cricket 🏏', 'Basketball 🏀', 'Badminton 🏸'].map(t => (
            <div key={t} style={{
              fontSize: 11, padding: '4px 12px', borderRadius: 99,
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.15)',
              color: 'rgba(255,255,255,0.7)',
              backdropFilter: 'blur(8px)',
              fontWeight: 400, letterSpacing: '0.02em',
            }}>{t}</div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
