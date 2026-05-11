import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useTheme } from '../App'

// Spinning vinyl record
function Vinyl({ dark }) {
  return (
    <div style={{ position: 'relative', width: 200, height: 200, flexShrink: 0 }}>
      {/* Glow */}
      <div style={{
        position: 'absolute', inset: -20,
        background: 'radial-gradient(circle, rgba(236,72,153,0.25) 0%, transparent 70%)',
        borderRadius: '50%', filter: 'blur(20px)',
      }} />
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
        style={{ width: '100%', height: '100%', borderRadius: '50%', position: 'relative' }}
      >
        {/* Vinyl disc */}
        <svg viewBox="0 0 200 200" style={{ width: '100%', height: '100%' }}>
          <defs>
            <radialGradient id="vg">
              <stop offset="0%" stopColor="#1a1a1a" />
              <stop offset="35%" stopColor="#111" />
              <stop offset="36%" stopColor="#222" />
              <stop offset="48%" stopColor="#1a1a1a" />
              <stop offset="49%" stopColor="#2a2a2a" />
              <stop offset="62%" stopColor="#1a1a1a" />
              <stop offset="63%" stopColor="#222" />
              <stop offset="75%" stopColor="#111" />
              <stop offset="100%" stopColor="#0a0a0a" />
            </radialGradient>
            <radialGradient id="label">
              <stop offset="0%" stopColor="#d946ef" />
              <stop offset="40%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#7c3aed" />
            </radialGradient>
          </defs>
          {/* Disc */}
          <circle cx="100" cy="100" r="98" fill="url(#vg)" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
          {/* Grooves */}
          {[40, 50, 60, 68, 76, 84, 90].map(r => (
            <circle key={r} cx="100" cy="100" r={r} fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" />
          ))}
          {/* Label */}
          <circle cx="100" cy="100" r="28" fill="url(#label)" />
          {/* Text on label */}
          <text x="100" y="96" textAnchor="middle" fill="rgba(255,255,255,0.9)" fontSize="6" fontFamily="Inter, sans-serif" fontWeight="600" letterSpacing="0.08em">PARADISE</text>
          <text x="100" y="106" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="4.5" fontFamily="Inter, sans-serif" letterSpacing="0.05em">ALBUM SINGLE</text>
          {/* Center hole */}
          <circle cx="100" cy="100" r="4" fill="#0a0a0a" />
          {/* Reflection */}
          <ellipse cx="75" cy="60" rx="8" ry="4" fill="rgba(255,255,255,0.04)" transform="rotate(-30 75 60)" />
        </svg>
      </motion.div>
    </div>
  )
}

// Animated equalizer bars
function Equalizer({ dark }) {
  const count = 20
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height: 60 }}>
      {Array.from({ length: count }, (_, i) => (
        <motion.div
          key={i}
          style={{
            width: 3, borderRadius: 1.5,
            background: dark
              ? `hsl(${280 + i * 4}, 70%, 65%)`
              : `hsl(${280 + i * 4}, 60%, 55%)`,
          }}
          animate={{ scaleY: [0.1, 0.4 + Math.sin(i * 0.8) * 0.5 + 0.5, 0.1] }}
          transition={{
            duration: 0.5 + (i % 5) * 0.1,
            repeat: Infinity,
            delay: i * 0.04,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}

export default function Music() {
  const ref = useRef(null)
  const { dark } = useTheme()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])

  const bg = dark ? '#100a14' : '#f5eef8'
  const textColor = dark ? '#e8e5df' : '#1c1917'
  const subColor = dark ? 'rgba(232,229,223,0.5)' : 'rgba(28,25,23,0.5)'

  return (
    <section
      ref={ref}
      style={{
        background: bg, position: 'relative', overflow: 'hidden',
        padding: 'clamp(80px,10vw,140px) clamp(24px,8vw,120px)',
        transition: 'background 0.5s',
      }}
    >
      {/* Background image with heavy overlay */}
      <motion.div
        style={{
          position: 'absolute', inset: '-10%',
          backgroundImage: 'url(/music.jpg)',
          backgroundSize: 'cover', backgroundPosition: 'center',
          y: imgY, opacity: dark ? 0.08 : 0.05,
          filter: 'saturate(0.3) blur(2px)',
        }}
      />

      {/* Ambient glow */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: dark
          ? 'radial-gradient(ellipse at 60% 40%, rgba(168,85,247,0.12) 0%, transparent 65%)'
          : 'radial-gradient(ellipse at 60% 40%, rgba(168,85,247,0.07) 0%, transparent 65%)',
      }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'clamp(160px,30%,280px) 1fr',
          gap: 'clamp(40px,6vw,80px)',
          alignItems: 'center',
        }}>
          {/* Left: vinyl */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 100, damping: 22 }}
          >
            <Vinyl dark={dark} />
          </motion.div>

          {/* Right: text + EQ */}
          <div>
            <motion.div
              style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: subColor, fontWeight: 300, marginBottom: 20 }}
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            >
              03 — Music
            </motion.div>

            <div style={{ overflow: 'hidden', marginBottom: 18 }}>
              <motion.h2
                style={{
                  fontFamily: 'var(--serif)', fontWeight: 700,
                  fontSize: 'clamp(32px,4.5vw,58px)',
                  color: textColor, letterSpacing: '-0.01em', lineHeight: 1.1,
                }}
                initial={{ y: '110%' }} whileInView={{ y: 0 }} viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 100, damping: 22, delay: 0.1 }}
              >
                Music.
              </motion.h2>
            </div>

            <motion.p
              style={{
                fontFamily: 'var(--sans)', fontWeight: 300, fontSize: 'clamp(14px,1.3vw,16px)',
                color: subColor, lineHeight: 1.75, marginBottom: 28, maxWidth: 400,
              }}
              initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: 0.25, duration: 0.7 }}
            >
              Music helps me focus, slow down, and create.
              <br />It sets the tempo for thinking.
            </motion.p>

            {/* EQ bars */}
            <motion.div
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <Equalizer dark={dark} />
            </motion.div>

            {/* Now playing */}
            <motion.div
              style={{
                display: 'flex', alignItems: 'center', gap: 10, marginTop: 20,
                padding: '8px 14px', borderRadius: 10,
                background: dark ? 'rgba(255,255,255,0.04)' : 'rgba(28,25,23,0.04)',
                border: `1px solid ${dark ? 'rgba(255,255,255,0.06)' : 'rgba(28,25,23,0.06)'}`,
                width: 'fit-content',
              }}
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
              transition={{ delay: 0.55, duration: 0.6 }}
            >
              <motion.div
                style={{ width: 7, height: 7, borderRadius: '50%', background: '#a855f7', flexShrink: 0 }}
                animate={{ scale: [1, 1.4, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 1.2, repeat: Infinity }}
              />
              <span style={{ fontSize: 11.5, color: subColor, fontWeight: 300, letterSpacing: '0.03em' }}>
                Always playing — ambient, indie, electronic
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
