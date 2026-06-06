'use client'
import Link from 'next/link'
import { useEffect, useRef } from 'react'

export default function LandingPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight

    const stars = Array.from({ length: 120 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.2 + 0.2,
      a: Math.random() * 0.5 + 0.1,
      speed: Math.random() * 0.3 + 0.05,
    }))

    let raf: number
    function draw() {
      ctx.clearRect(0, 0, canvas!.width, canvas!.height)
      stars.forEach(s => {
        s.y -= s.speed
        if (s.y < 0) s.y = canvas!.height
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255,255,255,${s.a})`
        ctx.fill()
      })
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => cancelAnimationFrame(raf)
  }, [])

  const categories = ['ethics', 'politics', 'life philosophy', 'economics', 'environment', 'identity', 'epistemology']

  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem', position: 'relative', overflow: 'hidden' }}>
      <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }} />

      <div style={{ textAlign: 'center', maxWidth: 560, position: 'relative', zIndex: 1 }}>
        <div style={{ fontSize: 11, letterSpacing: '0.14em', color: 'var(--text-tertiary)', marginBottom: 48, fontWeight: 400 }}>
          OPINIVERSE
        </div>

        <h1 className="font-display anim-fade-up" style={{ fontSize: 'clamp(36px, 6vw, 64px)', lineHeight: 1.15, color: 'var(--text-primary)', marginBottom: 20, animationDelay: '0.1s', opacity: 0 }}>
          Your answer,<br />
          <em>mapped to the universe.</em>
        </h1>

        <p className="anim-fade-up" style={{ fontSize: 16, color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 40, animationDelay: '0.25s', opacity: 0, fontWeight: 300 }}>
          There is no right opinion.<br />
          Only the one your life led you to.<br />
          Find it. Share it. Clash with others.
        </p>

        <div className="anim-fade-up" style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 48, animationDelay: '0.4s', opacity: 0 }}>
          <Link href="/signup" style={{
            padding: '13px 32px',
            background: 'var(--purple)',
            color: '#fff',
            borderRadius: 8,
            fontSize: 15,
            fontWeight: 400,
            textDecoration: 'none',
            letterSpacing: '0.02em',
            transition: 'background 0.2s',
          }}
            onMouseEnter={e => (e.currentTarget.style.background = 'var(--purple-dark)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'var(--purple)')}
          >
            create your creed
          </Link>
          <Link href="/map" style={{
            padding: '13px 24px',
            background: 'transparent',
            color: 'var(--text-secondary)',
            borderRadius: 8,
            fontSize: 15,
            textDecoration: 'none',
            border: '0.5px solid var(--border-hover)',
            transition: 'color 0.2s, border-color 0.2s',
          }}
            onMouseEnter={e => { e.currentTarget.style.color = 'var(--text-primary)'; e.currentTarget.style.borderColor = 'var(--border-hover)' }}
            onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-secondary)'; e.currentTarget.style.borderColor = 'var(--border)' }}
          >
            explore the universe →
          </Link>
        </div>

        <div className="anim-fade-up" style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap', animationDelay: '0.55s', opacity: 0 }}>
          {categories.map(c => (
            <span key={c} style={{ fontSize: 12, color: 'var(--text-tertiary)', border: '0.5px solid var(--border)', borderRadius: 20, padding: '4px 12px', fontWeight: 300 }}>
              {c}
            </span>
          ))}
        </div>

        <div className="anim-fade-up" style={{ marginTop: 64, display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, animationDelay: '0.7s', opacity: 0 }}>
          {[
            { num: '47K+', label: 'creeds written' },
            { num: '312',  label: 'planets in orbit' },
            { num: '2.1K', label: 'clashes this month' },
          ].map(s => (
            <div key={s.label} style={{ textAlign: 'center' }}>
              <div className="font-display" style={{ fontSize: 28, color: 'var(--text-primary)' }}>{s.num}</div>
              <div style={{ fontSize: 12, color: 'var(--text-tertiary)', marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
