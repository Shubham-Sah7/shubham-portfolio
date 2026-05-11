import { useRef } from 'react'
import { motion } from 'framer-motion'
import { useTheme } from '../App'

const TAGS = [
  { label: 'Product Design', icon: '◈', x: 0, y: 0, dur: 8, dx: 14, dy: 10 },
  { label: 'AI', icon: '◎', x: 15, y: -10, dur: 7, dx: -10, dy: 14 },
  { label: 'Systems', icon: '◆', x: 30, y: 8, dur: 10, dx: 12, dy: -8 },
  { label: 'Strategy', icon: '◉', x: 50, y: -5, dur: 9, dx: -14, dy: 10 },
  { label: 'Research', icon: '◎', x: 65, y: 12, dur: 8.5, dx: 10, dy: -12 },
  { label: 'Community', icon: '◐', x: 20, y: 20, dur: 11, dx: -12, dy: -10 },
  { label: 'Storytelling', icon: '◇', x: 45, y: -18, dur: 7.5, dx: 16, dy: 8 },
  { label: 'Creativity', icon: '◈', x: 75, y: 5, dur: 9.5, dx: -10, dy: 14 },
  { label: 'UX Writing', icon: '◆', x: 5, y: -20, dur: 10.5, dx: 10, dy: -10 },
  { label: 'Prototyping', icon: '◉', x: 60, y: -15, dur: 8, dx: -14, dy: 10 },
  { label: 'Design Ops', icon: '◇', x: 80, y: 18, dur: 12, dx: 8, dy: -12 },
  { label: 'Growth', icon: '◎', x: 35, y: 22, dur: 9, dx: -10, dy: 8 },
]

function FloatingTag({ label, icon, x, y, dur, dx, dy, delay, dark }) {
  return (
    <motion.div
      style={{
        position: 'absolute',
        left: `${x}%`,
        top: `${y + 50}%`,
        transform: 'translate(-50%, -50%)',
        display: 'flex', alignItems: 'center', gap: 7,
        padding: '8px 16px', borderRadius: 99,
        background: dark ? 'rgba(255,255,255,0.05)' : 'rgba(28,25,23,0.04)',
        border: `1px solid ${dark ? 'rgba(255,255,255,0.08)' : 'rgba(28,25,23,0.07)'}`,
        backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
        fontFamily: 'var(--sans)', fontSize: 13, fontWeight: 400,
        color: dark ? 'rgba(232,229,223,0.65)' : 'rgba(28,25,23,0.6)',
        cursor: 'default', userSelect: 'none', whiteSpace: 'nowrap',
        boxShadow: dark ? '0 4px 20px rgba(0,0,0,0.3)' : '0 4px 20px rgba(0,0,0,0.06)',
      }}
      animate={{
        x: [0, dx, dx * 0.4, dx * 0.8, 0],
        y: [0, dy * 0.5, dy, dy * 0.3, 0],
      }}
      transition={{
        duration: dur,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      }}
      whileHover={{ scale: 1.08, background: dark ? 'rgba(255,255,255,0.09)' : 'rgba(28,25,23,0.08)' }}
    >
      <span style={{ fontSize: 14, opacity: 0.6 }}>{icon}</span>
      {label}
    </motion.div>
  )
}

export default function Jack() {
  const { dark } = useTheme()

  const bg = dark ? '#0c0c0a' : '#faf9f7'
  const textColor = dark ? '#e8e5df' : '#1c1917'
  const subColor = dark ? 'rgba(232,229,223,0.45)' : 'rgba(28,25,23,0.45)'

  return (
    <section style={{
      background: bg,
      padding: 'clamp(80px,10vw,140px) clamp(24px,8vw,120px)',
      position: 'relative', overflow: 'hidden',
      transition: 'background 0.5s',
    }}>
      {/* Heading */}
      <div style={{ position: 'relative', zIndex: 2, marginBottom: 80 }}>
        <motion.div
          style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: subColor, fontWeight: 300, marginBottom: 20 }}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
        >
          06 — Range
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div style={{ overflow: 'hidden' }}>
            <motion.h2
              style={{
                fontFamily: 'var(--serif)', fontWeight: 700,
                fontSize: 'clamp(32px,4.5vw,58px)',
                color: textColor, letterSpacing: '-0.01em', lineHeight: 1.1,
              }}
              initial={{ y: '110%' }} whileInView={{ y: 0 }} viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 100, damping: 22 }}
            >
              A bit of a jack of all trades.
            </motion.h2>
          </div>
          <motion.p
            style={{
              fontFamily: 'var(--sans)', fontWeight: 300, fontSize: 'clamp(14px,1.3vw,16px)',
              color: subColor, lineHeight: 1.75, maxWidth: 480, marginTop: 14,
            }}
            initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            From research and strategy to systems and storytelling —
            curious across the whole product spectrum.
          </motion.p>
        </div>
      </div>

      {/* Floating tags canvas */}
      <motion.div
        style={{
          position: 'relative',
          height: 'clamp(220px, 35vw, 320px)',
          width: '100%',
        }}
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        {TAGS.map((t, i) => (
          <FloatingTag key={t.label} {...t} delay={i * 0.18} dark={dark} />
        ))}
      </motion.div>

      {/* Bottom divider */}
      <motion.div
        style={{ marginTop: 80, height: 1, background: 'var(--border)' }}
        initial={{ scaleX: 0, originX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      />
    </section>
  )
}
