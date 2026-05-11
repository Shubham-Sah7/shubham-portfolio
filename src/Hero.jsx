import { useState, useRef, useCallback, useEffect } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion'
import { useTheme } from './App'

// ─── Floating card portal ──────────────────────────────────────────────────────
function FloatingCard({ triggerRect, children, onEnter, onLeave }) {
  const ref = useRef(null)
  const [pos, setPos] = useState({ x: -999, y: -999, ready: false })

  useEffect(() => {
    if (!ref.current || !triggerRect) return
    const w = ref.current.offsetWidth
    const h = ref.current.offsetHeight
    const vw = window.innerWidth
    let x = triggerRect.left + triggerRect.width / 2 - w / 2
    let y = triggerRect.top - h - 14
    if (x + w > vw - 16) x = vw - w - 16
    if (x < 16) x = 16
    if (y < 16) y = triggerRect.bottom + 12
    setPos({ x, y, ready: true })
  }, [triggerRect])

  return (
    <motion.div
      ref={ref}
      style={{
        position: 'fixed', left: pos.x, top: pos.y, zIndex: 9999,
        pointerEvents: 'auto',
        opacity: pos.ready ? undefined : 0,
      }}
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: pos.ready ? 1 : 0, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      {children}
    </motion.div>
  )
}

// ─── Card shell ────────────────────────────────────────────────────────────────
function Shell({ children, dark, w, style = {} }) {
  return (
    <div style={{
      width: w,
      background: dark ? 'rgba(16,16,14,0.92)' : 'rgba(252,251,249,0.92)',
      border: `1px solid ${dark ? 'rgba(255,255,255,0.08)' : 'rgba(28,25,23,0.08)'}`,
      borderRadius: 16,
      backdropFilter: 'blur(28px)', WebkitBackdropFilter: 'blur(28px)',
      boxShadow: dark
        ? '0 0 0 0.5px rgba(255,255,255,0.04), 0 24px 60px rgba(0,0,0,0.6), 0 1px 0 rgba(255,255,255,0.03) inset'
        : '0 0 0 0.5px rgba(0,0,0,0.04), 0 24px 60px rgba(0,0,0,0.1), 0 1px 0 rgba(255,255,255,0.9) inset',
      overflow: 'hidden',
      fontFamily: 'var(--sans)',
      ...style,
    }}>
      {children}
    </div>
  )
}

// ─── Tilt wrapper ──────────────────────────────────────────────────────────────
function Tilt({ children }) {
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const springRx = useSpring(rx, { stiffness: 200, damping: 18 })
  const springRy = useSpring(ry, { stiffness: 200, damping: 18 })

  return (
    <motion.div
      style={{ rotateX: springRx, rotateY: springRy, transformPerspective: 800 }}
      onMouseMove={e => {
        const r = e.currentTarget.getBoundingClientRect()
        const cx = (e.clientX - r.left) / r.width - 0.5
        const cy = (e.clientY - r.top) / r.height - 0.5
        ry.set(cx * 10)
        rx.set(-cy * 8)
      }}
      onMouseLeave={() => { rx.set(0); ry.set(0) }}
    >
      {children}
    </motion.div>
  )
}

// ─── HoverWord ─────────────────────────────────────────────────────────────────
function HoverWord({ children, card }) {
  const [open, setOpen] = useState(false)
  const [rect, setRect] = useState(null)
  const ref = useRef(null)
  const timer = useRef(null)

  const show = useCallback(() => {
    clearTimeout(timer.current)
    setRect(ref.current?.getBoundingClientRect() ?? null)
    setOpen(true)
  }, [])

  const hide = useCallback(() => {
    timer.current = setTimeout(() => setOpen(false), 140)
  }, [])

  return (
    <>
      <span ref={ref} className="hw" onMouseEnter={show} onMouseLeave={hide}
        onTouchStart={e => { e.preventDefault(); show() }}
        onTouchEnd={() => setTimeout(() => setOpen(false), 2200)}
      >
        {children}
      </span>
      <AnimatePresence>
        {open && (
          <FloatingCard triggerRect={rect} onEnter={() => clearTimeout(timer.current)} onLeave={hide}>
            {card}
          </FloatingCard>
        )}
      </AnimatePresence>
    </>
  )
}

// ─── Animated counter ──────────────────────────────────────────────────────────
function Counter({ to, duration = 1.5 }) {
  const [v, setV] = useState(0)
  useEffect(() => {
    const start = performance.now()
    const tick = (now) => {
      const t = Math.min((now - start) / (duration * 1000), 1)
      const ease = 1 - Math.pow(1 - t, 3)
      setV(Math.round(ease * to))
      if (t < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [])
  return <>{v >= 1000 ? `${(v / 1000).toFixed(1)}K+` : v}</>
}

// ─── 1. Profile / Name card ────────────────────────────────────────────────────
function NameCard({ dark }) {
  return (
    <Tilt>
      <Shell dark={dark} w={260}>
        {/* LinkedIn-style header */}
        <div style={{
          height: 64,
          background: dark
            ? 'linear-gradient(135deg, #1a2a2a 0%, #0d1a1a 100%)'
            : 'linear-gradient(135deg, #c9e8e0 0%, #a8d8cc 100%)',
          position: 'relative',
        }} />
        {/* Avatar */}
        <div style={{ padding: '0 18px', marginTop: -30, marginBottom: 12, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div style={{
            width: 60, height: 60, borderRadius: '50%',
            background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a78bfa 100%)',
            border: `3px solid ${dark ? '#0c0c0a' : '#faf9f7'}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 700, fontSize: 18, color: '#fff',
            boxShadow: '0 2px 12px rgba(99,102,241,0.35)',
            flexShrink: 0,
          }}>SS</div>
          <div style={{
            fontSize: 10, padding: '3px 10px', borderRadius: 99,
            background: dark ? 'rgba(255,255,255,0.07)' : 'rgba(28,25,23,0.06)',
            color: dark ? 'rgba(232,229,223,0.5)' : 'rgba(28,25,23,0.4)',
            border: `1px solid ${dark ? 'rgba(255,255,255,0.08)' : 'rgba(28,25,23,0.07)'}`,
            fontWeight: 500, letterSpacing: '0.03em',
          }}>He/Him</div>
        </div>
        <div style={{ padding: '0 18px 16px' }}>
          <div style={{ fontSize: 14.5, fontWeight: 600, color: dark ? '#e8e5df' : '#1c1917', lineHeight: 1.3 }}>Shubham Sah</div>
          <div style={{ fontSize: 11.5, color: dark ? 'rgba(232,229,223,0.45)' : 'rgba(28,25,23,0.42)', marginTop: 5, lineHeight: 1.55 }}>
            Full Stack Designer ✦ Product Strategy ✦ IIT Patna ✦ Building with AI
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 8 }}>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: dark ? 'rgba(232,229,223,0.3)' : 'rgba(28,25,23,0.3)' }}>
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
              <circle cx="12" cy="9" r="2.5" />
            </svg>
            <span style={{ fontSize: 11, color: dark ? 'rgba(232,229,223,0.32)' : 'rgba(28,25,23,0.35)' }}>Bengaluru, Karnataka, India</span>
          </div>
          <div style={{
            marginTop: 12, paddingTop: 12,
            borderTop: `1px solid ${dark ? 'rgba(255,255,255,0.06)' : 'rgba(28,25,23,0.06)'}`,
            display: 'flex', gap: 14,
          }}>
            {[{ n: '25,542', l: 'followers' }, { n: '500+', l: 'connections' }].map(({ n, l }) => (
              <div key={l}>
                <div style={{ fontSize: 13, fontWeight: 600, color: dark ? '#e8e5df' : '#1c1917' }}>{n}</div>
                <div style={{ fontSize: 10, color: dark ? 'rgba(232,229,223,0.35)' : 'rgba(28,25,23,0.35)' }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </Shell>
    </Tilt>
  )
}

// ─── 2. IIT Patna card ─────────────────────────────────────────────────────────
function IITCard({ dark }) {
  return (
    <Shell dark={dark} w={220}>
      {/* Blueprint-inspired header */}
      <div style={{
        height: 100, position: 'relative', overflow: 'hidden',
        background: dark ? '#0a1428' : '#0f2250',
      }}>
        <svg viewBox="0 0 220 100" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
          {/* Blueprint grid */}
          {Array.from({ length: 12 }, (_, i) => (
            <line key={`v${i}`} x1={i * 20} y1="0" x2={i * 20} y2="100" stroke="rgba(100,160,255,0.12)" strokeWidth="0.5" />
          ))}
          {Array.from({ length: 6 }, (_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 20} x2="220" y2={i * 20} stroke="rgba(100,160,255,0.12)" strokeWidth="0.5" />
          ))}
          {/* Campus silhouette */}
          <rect x="30" y="55" width="160" height="45" fill="rgba(100,160,255,0.12)" />
          <rect x="60" y="38" width="28" height="62" fill="rgba(100,160,255,0.15)" />
          <rect x="100" y="28" width="36" height="72" fill="rgba(100,160,255,0.18)" />
          <rect x="152" y="42" width="22" height="58" fill="rgba(100,160,255,0.13)" />
          <polygon points="118,8 136,28 100,28" fill="rgba(100,160,255,0.22)" />
          {/* Cross on dome */}
          <line x1="118" y1="8" x2="118" y2="2" stroke="rgba(100,160,255,0.4)" strokeWidth="1" />
          {/* Stars */}
          {[{ x: 18, y: 12 }, { x: 190, y: 16 }, { x: 200, y: 8 }, { x: 8, y: 22 }].map((s, i) => (
            <motion.circle key={i} cx={s.x} cy={s.y} r="1.2" fill="rgba(200,220,255,0.7)"
              animate={{ opacity: [0.3, 0.9, 0.3] }}
              transition={{ duration: 1.8 + i * 0.3, repeat: Infinity, delay: i * 0.4 }}
            />
          ))}
          {/* Measurement line */}
          <line x1="30" y1="95" x2="190" y2="95" stroke="rgba(100,160,255,0.35)" strokeWidth="0.8" strokeDasharray="3 3" />
        </svg>
        <div style={{
          position: 'absolute', bottom: 7, left: 10,
          fontSize: 9, letterSpacing: '0.12em', fontWeight: 500,
          color: 'rgba(140,180,255,0.6)',
        }}>IIT PATNA</div>
      </div>
      <div style={{ padding: '12px 16px 14px' }}>
        <div style={{ fontSize: 13.5, fontWeight: 600, color: dark ? '#e8e5df' : '#1c1917' }}>IIT Patna</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 6 }}>
          <div style={{
            fontSize: 10, padding: '2px 8px', borderRadius: 99,
            background: 'rgba(100,160,255,0.12)',
            color: 'rgba(100,160,255,0.9)',
            border: '1px solid rgba(100,160,255,0.2)', fontWeight: 500,
          }}>MBA Alumnus</div>
        </div>
        <div style={{ marginTop: 8, fontSize: 11.5, color: dark ? 'rgba(232,229,223,0.4)' : 'rgba(28,25,23,0.4)', lineHeight: 1.5 }}>
          Indian Institute of Technology, Patna
        </div>
      </div>
    </Shell>
  )
}

// ─── 3. Followers / social card ────────────────────────────────────────────────
function SocialCard({ dark }) {
  return (
    <Shell dark={dark} w={230}>
      <div style={{ padding: '16px 18px 18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8, background: '#0A66C2',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: dark ? '#e8e5df' : '#1c1917' }}>LinkedIn</div>
            <div style={{ fontSize: 11, color: dark ? 'rgba(232,229,223,0.4)' : 'rgba(28,25,23,0.4)' }}>Social reach</div>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 12 }}>
          {[
            { label: 'Followers', to: 25542 },
            { label: 'Monthly reach', to: 80000 },
          ].map(({ label, to }) => (
            <div key={label} style={{
              padding: '10px 12px', borderRadius: 10,
              background: dark ? 'rgba(255,255,255,0.04)' : 'rgba(28,25,23,0.03)',
              border: `1px solid ${dark ? 'rgba(255,255,255,0.06)' : 'rgba(28,25,23,0.06)'}`,
            }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: dark ? '#e8e5df' : '#1c1917', lineHeight: 1 }}>
                <Counter to={to} />
              </div>
              <div style={{ fontSize: 10, color: dark ? 'rgba(232,229,223,0.35)' : 'rgba(28,25,23,0.35)', marginTop: 4, lineHeight: 1.3 }}>{label}</div>
            </div>
          ))}
        </div>
        <motion.div
          style={{
            display: 'flex', alignItems: 'center', gap: 6, padding: '7px 10px', borderRadius: 8,
            background: dark ? 'rgba(34,197,94,0.08)' : 'rgba(34,197,94,0.07)',
            border: `1px solid rgba(34,197,94,0.15)`,
          }}
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#22c55e', flexShrink: 0 }} />
          <span style={{ fontSize: 10.5, color: dark ? 'rgba(232,229,223,0.55)' : 'rgba(28,25,23,0.5)', fontWeight: 400 }}>
            Growing daily · Design, AI, Product
          </span>
        </motion.div>
      </div>
    </Shell>
  )
}

// ─── 4. Design community card ──────────────────────────────────────────────────
function CommunityCard({ dark }) {
  const members = [
    { i: 'AK', bg: '#f87171' }, { i: 'PR', bg: '#60a5fa' }, { i: 'SM', bg: '#34d399' },
    { i: 'NJ', bg: '#a78bfa' }, { i: 'RV', bg: '#fb923c' }, { i: 'DT', bg: '#f472b6' },
  ]
  const bubbles = [
    { text: 'This critique was 🔥', delay: 0 },
    { text: '4K+ designers 🎨', delay: 0.3 },
    { text: 'Weekly sessions!', delay: 0.6 },
  ]

  return (
    <Shell dark={dark} w={250}>
      <div style={{ padding: '16px 18px 18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: dark ? '#e8e5df' : '#1c1917' }}>Design Community</div>
          <div style={{
            fontSize: 10, padding: '2px 8px', borderRadius: 99,
            background: dark ? 'rgba(255,255,255,0.06)' : 'rgba(28,25,23,0.05)',
            color: dark ? 'rgba(232,229,223,0.45)' : 'rgba(28,25,23,0.4)',
            border: `1px solid ${dark ? 'rgba(255,255,255,0.07)' : 'rgba(28,25,23,0.06)'}`,
            fontWeight: 500,
          }}>4,000+ members</div>
        </div>
        {/* Stacked avatars */}
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 14 }}>
          {members.map((m, i) => (
            <motion.div
              key={i}
              initial={{ x: -8, opacity: 0, scale: 0.8 }}
              animate={{ x: 0, opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.06, type: 'spring', stiffness: 350, damping: 22 }}
              style={{
                width: 30, height: 30, borderRadius: '50%', background: m.bg,
                border: `2px solid ${dark ? '#0c0c0a' : '#faf9f7'}`,
                marginLeft: i === 0 ? 0 : -10, zIndex: members.length - i,
                position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 9.5, fontWeight: 700, color: '#fff', flexShrink: 0,
              }}
            >{m.i}</motion.div>
          ))}
          <div style={{ marginLeft: 10, fontSize: 11, color: dark ? 'rgba(232,229,223,0.38)' : 'rgba(28,25,23,0.38)' }}>
            & 3,994 more
          </div>
        </div>
        {/* Chat bubbles */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {bubbles.map((b, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + b.delay, duration: 0.4 }}
              style={{
                padding: '6px 10px', borderRadius: i === 0 ? '10px 10px 10px 2px' : 8,
                background: i % 2 === 0
                  ? (dark ? 'rgba(99,102,241,0.15)' : 'rgba(99,102,241,0.09)')
                  : (dark ? 'rgba(255,255,255,0.05)' : 'rgba(28,25,23,0.04)'),
                border: `1px solid ${i % 2 === 0 ? 'rgba(99,102,241,0.2)' : (dark ? 'rgba(255,255,255,0.07)' : 'rgba(28,25,23,0.06)')}`,
                fontSize: 11.5, color: dark ? 'rgba(232,229,223,0.7)' : 'rgba(28,25,23,0.65)',
                alignSelf: i % 2 === 1 ? 'flex-end' : 'flex-start',
                maxWidth: '85%',
              }}
            >{b.text}</motion.div>
          ))}
        </div>
      </div>
    </Shell>
  )
}

// ─── Hero section ──────────────────────────────────────────────────────────────
const lines = [
  { type: 'name' },
  { type: 'divider' },
  { type: 'role', text: 'Product Designer · Product Strategy · AI Experiences' },
  { type: 'spacer' },
  { type: 'body1' },
  { type: 'spacer2' },
  { type: 'body2' },
]

export default function Hero() {
  const { dark } = useTheme()

  const W = (word, card) => <HoverWord card={card}>{word}</HoverWord>

  return (
    <section style={{
      minHeight: '100vh',
      display: 'flex', flexDirection: 'column', justifyContent: 'center',
      padding: 'clamp(80px, 10vw, 140px) clamp(24px, 8vw, 120px) 80px',
      position: 'relative', zIndex: 1,
    }}>
      {/* Index label */}
      <motion.div
        style={{
          fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase',
          color: 'var(--muted)', fontWeight: 300, marginBottom: 48,
        }}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1, duration: 0.6 }}
      >
        Portfolio · 2025
      </motion.div>

      {/* Name */}
      <div style={{ overflow: 'hidden', marginBottom: 6 }}>
        <motion.h1
          style={{
            fontFamily: 'var(--serif)', fontWeight: 700,
            fontSize: 'clamp(52px, 8.5vw, 112px)',
            letterSpacing: '-0.02em', lineHeight: 1.02,
            color: 'var(--text)',
          }}
          initial={{ y: '110%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 120, damping: 22, delay: 0.15 }}
        >
          {W('Shubham Sah', <NameCard dark={dark} />)}
        </motion.h1>
      </div>

      {/* Divider line */}
      <motion.div
        style={{ height: 1, background: 'var(--border)', marginBottom: 20, maxWidth: 560 }}
        initial={{ scaleX: 0, originX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Role */}
      <div style={{ overflow: 'hidden', marginBottom: 32 }}>
        <motion.p
          style={{
            fontFamily: 'var(--sans)', fontWeight: 300,
            fontSize: 'clamp(13px, 1.5vw, 16px)',
            letterSpacing: '0.06em', textTransform: 'uppercase',
            color: 'var(--sub)',
          }}
          initial={{ y: '110%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 140, damping: 24, delay: 0.45 }}
        >
          Product Designer · Product Strategy · AI Experiences
        </motion.p>
      </div>

      {/* Body text */}
      <div style={{ maxWidth: 560 }}>
        {[
          <>
            I design thoughtful AI-driven digital products focused on UX, systems thinking, and scalable user experiences.
          </>,
          <>
            Alumnus of {W('IIT Patna', <IITCard dark={dark} />)}, founder of a growing{' '}
            {W('design community', <CommunityCard dark={dark} />)} of 4,000+ designers,
            and followed by {W('25K+ people', <SocialCard dark={dark} />)} across LinkedIn and social platforms.
          </>,
        ].map((text, i) => (
          <div key={i} style={{ overflow: 'hidden', marginBottom: i === 0 ? 18 : 0 }}>
            <motion.p
              style={{
                fontFamily: 'var(--sans)', fontWeight: 400,
                fontSize: 'clamp(15px, 1.4vw, 17px)',
                lineHeight: 1.78, color: 'var(--sub)',
              }}
              initial={{ y: '110%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 130, damping: 25, delay: 0.6 + i * 0.12 }}
            >
              {text}
            </motion.p>
          </div>
        ))}
      </div>

      {/* Scroll indicator */}
      <motion.div
        style={{
          position: 'absolute', bottom: 36, left: 'clamp(24px, 8vw, 120px)',
          display: 'flex', alignItems: 'center', gap: 10,
          fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase',
          color: 'var(--muted)', fontWeight: 300,
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <motion.div
          style={{ width: 1, height: 28, background: 'var(--muted)' }}
          animate={{ scaleY: [0.3, 1, 0.3], originY: 0 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
        Scroll
      </motion.div>
    </section>
  )
}
