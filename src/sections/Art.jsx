import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useTheme } from '../App'

// Animated pencil SVG path
function SketchLines({ dark }) {
  const color = dark ? 'rgba(232,229,223,0.18)' : 'rgba(28,25,23,0.12)'
  return (
    <svg viewBox="0 0 260 180" fill="none" style={{ width: '100%', height: '100%' }}>
      {/* Wireframe elements */}
      <motion.rect x="12" y="12" width="100" height="20" rx="4"
        stroke={dark ? 'rgba(232,229,223,0.35)' : 'rgba(28,25,23,0.25)'} strokeWidth="1.2"
        initial={{ pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }} transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
      />
      <motion.rect x="12" y="46" width="160" height="8" rx="3"
        stroke={color} strokeWidth="1"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
        viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.4 }}
      />
      <motion.rect x="12" y="62" width="120" height="8" rx="3"
        stroke={color} strokeWidth="1"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
        viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.55 }}
      />
      <motion.rect x="12" y="90" width="230" height="80" rx="8"
        stroke={dark ? 'rgba(232,229,223,0.2)' : 'rgba(28,25,23,0.15)'} strokeWidth="1.2"
        strokeDasharray="5 4"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
        viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.3 }}
      />
      {/* Image placeholder crosses */}
      <motion.line x1="12" y1="90" x2="242" y2="170" stroke={color} strokeWidth="0.8"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
        viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.9 }}
      />
      <motion.line x1="242" y1="90" x2="12" y2="170" stroke={color} strokeWidth="0.8"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
        viewport={{ once: true }} transition={{ duration: 0.6, delay: 1.0 }}
      />
      {/* Measurement annotations */}
      <motion.line x1="0" y1="12" x2="0" y2="170" stroke="rgba(99,102,241,0.3)" strokeWidth="0.8"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
        viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.8 }}
      />
      <motion.line x1="12" y1="175" x2="242" y2="175" stroke="rgba(99,102,241,0.3)" strokeWidth="0.8"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
        viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.85 }}
      />
      {/* Pencil cursor */}
      <motion.g
        animate={{ x: [0, 60, 120, 60, 0], y: [0, -20, 10, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <line x1="195" y1="50" x2="205" y2="40" stroke={dark ? 'rgba(232,229,223,0.5)' : 'rgba(28,25,23,0.45)'} strokeWidth="2" strokeLinecap="round" />
        <polygon points="195,50 205,40 207,44" fill={dark ? 'rgba(232,229,223,0.3)' : 'rgba(28,25,23,0.25)'} />
      </motion.g>
      {/* Grid dots */}
      {Array.from({ length: 6 }, (_, x) =>
        Array.from({ length: 4 }, (_, y) => (
          <circle key={`${x}-${y}`} cx={130 + x * 22} cy={20 + y * 18} r="1.2"
            fill={dark ? 'rgba(232,229,223,0.1)' : 'rgba(28,25,23,0.08)'} />
        ))
      )}
    </svg>
  )
}

export default function Art() {
  const ref = useRef(null)
  const { dark } = useTheme()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])

  const bg = dark ? '#0e0c0b' : '#faf8f4'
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
      {/* Background image — very faint */}
      <motion.div style={{
        position: 'absolute', inset: '-10%',
        backgroundImage: 'url(/art.jpg)',
        backgroundSize: 'cover', backgroundPosition: 'center',
        y: imgY, opacity: dark ? 0.07 : 0.05,
        filter: 'saturate(0.4) blur(3px)',
      }} />

      {/* Texture overlay */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `radial-gradient(circle at 70% 60%, ${dark ? 'rgba(99,102,241,0.05)' : 'rgba(99,102,241,0.04)'} 0%, transparent 55%)`,
      }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr clamp(200px,35%,320px)',
          gap: 'clamp(40px,6vw,80px)',
          alignItems: 'center',
        }}>
          {/* Left: text */}
          <div>
            <motion.div
              style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: subColor, fontWeight: 300, marginBottom: 20 }}
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            >
              05 — Art & Sketching
            </motion.div>

            <div style={{ overflow: 'hidden', marginBottom: 18 }}>
              <motion.h2
                style={{
                  fontFamily: 'var(--serif)', fontWeight: 700, fontStyle: 'italic',
                  fontSize: 'clamp(32px,4.5vw,58px)',
                  color: textColor, letterSpacing: '-0.01em', lineHeight: 1.1,
                }}
                initial={{ y: '110%' }} whileInView={{ y: 0 }} viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 100, damping: 22 }}
              >
                Sketching ideas.
              </motion.h2>
            </div>

            <motion.p
              style={{
                fontFamily: 'var(--sans)', fontWeight: 300, fontSize: 'clamp(14px,1.3vw,16px)',
                color: subColor, lineHeight: 1.75, maxWidth: 420, marginBottom: 28,
              }}
              initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: 0.25, duration: 0.7 }}
            >
              I enjoy sketching ideas beyond digital screens.
              <br />Sometimes the best wireframe is a napkin drawing.
            </motion.p>

            {/* Floating notes */}
            <motion.div
              style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              {[
                { icon: '⬡', text: 'Wireframes' },
                { icon: '◈', text: 'System maps' },
                { icon: '◇', text: 'Flow diagrams' },
                { icon: '○', text: 'Rough concepts' },
              ].map(({ icon, text }) => (
                <motion.div key={text}
                  whileHover={{ y: -2, scale: 1.02 }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 7,
                    padding: '6px 12px', borderRadius: 8,
                    background: dark ? 'rgba(255,255,255,0.04)' : 'rgba(28,25,23,0.04)',
                    border: `1px solid ${dark ? 'rgba(255,255,255,0.07)' : 'rgba(28,25,23,0.07)'}`,
                    fontSize: 12, color: subColor, fontWeight: 400,
                    cursor: 'default',
                  }}
                >
                  <span style={{ fontSize: 14, opacity: 0.7 }}>{icon}</span>
                  {text}
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right: sketch visualization */}
          <motion.div
            style={{
              aspectRatio: '4/3', borderRadius: 12, overflow: 'hidden',
              background: dark ? 'rgba(255,255,255,0.02)' : 'rgba(28,25,23,0.02)',
              border: `1px solid ${dark ? 'rgba(255,255,255,0.06)' : 'rgba(28,25,23,0.06)'}`,
              padding: 16,
            }}
            initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 100, damping: 22, delay: 0.15 }}
          >
            <SketchLines dark={dark} />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
