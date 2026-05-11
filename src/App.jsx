import { useState, useEffect, createContext, useContext, useRef } from 'react'
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion'
import Hero from './Hero'
import Moodboard from './sections/Moodboard'
import Films from './sections/Films'
import Music from './sections/Music'
import Sports from './sections/Sports'
import Art from './sections/Art'
import Jack from './sections/Jack'
import './index.css'

export const Theme = createContext({ dark: false, toggle: () => {} })
export const useTheme = () => useContext(Theme)

// ─── Grain overlay ─────────────────────────────────────────────────────────────
function Grain() {
  return (
    <svg id="grain" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <filter id="fn">
        <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="4" stitchTiles="stitch">
          <animate attributeName="seed" values="0;100" dur="0.4s" repeatCount="indefinite" />
        </feTurbulence>
        <feColorMatrix type="saturate" values="0" />
        <feBlend in="SourceGraphic" mode="overlay" />
      </filter>
      <rect width="100%" height="100%" filter="url(#fn)" opacity="0.06" />
    </svg>
  )
}

// ─── Ambient floating particles ────────────────────────────────────────────────
function Particles({ dark }) {
  const pts = useRef(
    Array.from({ length: 14 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      s: Math.random() * 2.4 + 0.8,
      dur: Math.random() * 14 + 12,
      delay: Math.random() * 8,
    }))
  ).current

  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden' }}>
      {pts.map(p => (
        <motion.div
          key={p.id}
          style={{
            position: 'absolute',
            left: `${p.x}%`, top: `${p.y}%`,
            width: p.s, height: p.s,
            borderRadius: '50%',
            background: dark ? 'rgba(255,255,255,0.15)' : 'rgba(28,25,23,0.12)',
          }}
          animate={{ y: [-12, 12, -12], opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  )
}

// ─── Cursor follower ───────────────────────────────────────────────────────────
function Cursor({ dark }) {
  const mx = useMotionValue(-100)
  const my = useMotionValue(-100)
  const x = useSpring(mx, { stiffness: 100, damping: 20 })
  const y = useSpring(my, { stiffness: 100, damping: 20 })

  useEffect(() => {
    const onMove = (e) => { mx.set(e.clientX); my.set(e.clientY) }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <motion.div
      style={{
        position: 'fixed', top: 0, left: 0, zIndex: 999, pointerEvents: 'none',
        width: 18, height: 18, borderRadius: '50%',
        translateX: '-50%', translateY: '-50%',
        x, y,
        border: `1px solid ${dark ? 'rgba(232,229,223,0.25)' : 'rgba(28,25,23,0.18)'}`,
        mixBlendMode: 'normal',
        transition: 'border-color 0.4s',
      }}
    />
  )
}

// ─── Theme toggle (morphing sun/moon) ─────────────────────────────────────────
function Toggle({ dark, toggle }) {
  return (
    <motion.button
      onClick={toggle}
      style={{
        position: 'fixed', top: 24, right: 24, zIndex: 300,
        background: dark ? 'rgba(255,255,255,0.06)' : 'rgba(28,25,23,0.05)',
        border: `1px solid ${dark ? 'rgba(255,255,255,0.1)' : 'rgba(28,25,23,0.09)'}`,
        borderRadius: 99, padding: '7px 16px 7px 11px',
        display: 'flex', alignItems: 'center', gap: 8,
        cursor: 'pointer', outline: 'none',
        fontFamily: 'var(--sans)', fontSize: 12, fontWeight: 500,
        color: dark ? 'rgba(232,229,223,0.65)' : 'rgba(28,25,23,0.5)',
        backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)',
        transition: 'color 0.4s, background 0.4s, border-color 0.4s',
      }}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.svg
        width="14" height="14" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
        animate={{ rotate: dark ? 0 : 180 }}
        transition={{ type: 'spring', stiffness: 180, damping: 18 }}
      >
        {dark ? (
          <>
            <circle cx="12" cy="12" r="5" />
            <line x1="12" y1="1" x2="12" y2="3" />
            <line x1="12" y1="21" x2="12" y2="23" />
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
            <line x1="1" y1="12" x2="3" y2="12" />
            <line x1="21" y1="12" x2="23" y2="12" />
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
          </>
        ) : (
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        )}
      </motion.svg>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={dark ? 'light' : 'dark'}
          initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18 }}
        >
          {dark ? 'Light' : 'Dark'}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  )
}

// ─── Section divider ───────────────────────────────────────────────────────────
export function SectionNumber({ n }) {
  const { dark } = useTheme()
  return (
    <div style={{
      fontFamily: 'var(--sans)', fontSize: 11, fontWeight: 300,
      letterSpacing: '0.14em', textTransform: 'uppercase',
      color: dark ? 'rgba(232,229,223,0.28)' : 'rgba(28,25,23,0.28)',
      marginBottom: 20,
    }}>
      {n}
    </div>
  )
}

// ─── Root ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [dark, setDark] = useState(false)
  const toggle = () => setDark(d => !d)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <Theme.Provider value={{ dark, toggle }}>
      <div style={{ position: 'relative', background: 'var(--bg)', transition: 'background 0.5s', minHeight: '100vh' }}>
        <Grain />
        <Particles dark={dark} />
        <Cursor dark={dark} />
        <Toggle dark={dark} toggle={toggle} />
        <Hero />
        <Moodboard />
        <Films />
        <Music />
        <Sports />
        <Art />
        <Jack />
        <footer style={{
          padding: '48px 0 32px',
          textAlign: 'center',
          fontFamily: 'var(--sans)', fontSize: 12, fontWeight: 300,
          color: 'var(--muted)', letterSpacing: '0.06em',
          borderTop: '1px solid var(--border)',
        }}>
          Shubham Sah · Bangalore · {new Date().getFullYear()}
        </footer>
      </div>
    </Theme.Provider>
  )
}
