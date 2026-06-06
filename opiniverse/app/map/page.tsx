'use client'
import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { PLANETS } from '@/lib/planets'

export default function MapPage() {
  const router = useRouter()
  const bgRef   = useRef<HTMLCanvasElement>(null)
  const mainRef = useRef<HTMLCanvasElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState<string | null>(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const bgC  = bgRef.current
    const mainC = mainRef.current
    if (!wrap || !bgC || !mainC) return

    const W = wrap.clientWidth, H = wrap.clientHeight
    bgC.width = mainC.width  = W
    bgC.height = mainC.height = H

    // Draw static stars
    const bx = bgC.getContext('2d')!
    bx.fillStyle = '#08080f'
    bx.fillRect(0, 0, W, H)
    for (let i = 0; i < 200; i++) {
      bx.beginPath()
      bx.arc(Math.random()*W, Math.random()*H, Math.random()*1.1+0.2, 0, Math.PI*2)
      bx.fillStyle = `rgba(255,255,255,${Math.random()*.5+.1})`
      bx.fill()
    }

    const ctx = mainC.getContext('2d')!
    let hovP: typeof PLANETS[0] | null = null
    let raf: number

    function draw(t: number) {
      ctx.clearRect(0, 0, W, H)
      PLANETS.forEach(p => {
        const px = p.x*W, py = p.y*H
        const isH = hovP?.id === p.id
        const pulse = isH ? 1 + Math.sin(t*.003)*.05 : 1
        const r = p.r * pulse

        ctx.beginPath(); ctx.arc(px, py, r+10, 0, Math.PI*2)
        ctx.fillStyle = p.color + (isH ? '28' : '10'); ctx.fill()

        ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI*2)
        ctx.fillStyle = p.color; ctx.fill()

        ctx.beginPath(); ctx.arc(px, py-r*.28, r*.42, 0, Math.PI*2)
        ctx.fillStyle = 'rgba(255,255,255,.07)'; ctx.fill()

        if (isH) {
          ctx.beginPath(); ctx.arc(px, py, r+5, 0, Math.PI*2)
          ctx.strokeStyle = p.color; ctx.lineWidth = 1; ctx.stroke()
        }

        if (r > 12) {
          ctx.fillStyle = 'rgba(255,255,255,.8)'
          ctx.font = `300 ${Math.max(10, Math.round(r*.32))}px DM Sans, sans-serif`
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
          ctx.fillText(p.name.split(' ')[0], px, py)
        }
      })

      // "you" dot
      const yx = .42*W, yy = .50*H
      const yp = 5 + Math.sin(t*.004)*2
      ctx.beginPath(); ctx.arc(yx, yy, yp+6, 0, Math.PI*2)
      ctx.fillStyle = 'rgba(255,255,255,.06)'; ctx.fill()
      ctx.beginPath(); ctx.arc(yx, yy, 5, 0, Math.PI*2)
      ctx.fillStyle = '#fff'; ctx.fill()
      ctx.fillStyle = 'rgba(255,255,255,.5)'
      ctx.font = '300 11px DM Sans, sans-serif'
      ctx.textAlign = 'center'; ctx.textBaseline = 'top'
      ctx.fillText('you', yx, yy+9)

      raf = requestAnimationFrame(draw)
    }
    requestAnimationFrame(draw)

    function onMove(e: MouseEvent) {
      if (!mainC) return
      const rect = mainC.getBoundingClientRect()
      const mx = e.clientX-rect.left, my = e.clientY-rect.top
      const found = PLANETS.find(p => {
        const dx = mx-p.x*W, dy = my-p.y*H
        return Math.sqrt(dx*dx+dy*dy) < p.r+12
      }) ?? null
      hovP = found
      mainC.style.cursor = found ? 'pointer' : 'default'
      setHovered(found?.name ?? null)
    }

    function onClick(e: MouseEvent) {
      if (!mainC) return
      const rect = mainC.getBoundingClientRect()
      const mx = e.clientX-rect.left, my = e.clientY-rect.top
      const found = PLANETS.find(p => {
        const dx = mx-p.x*W, dy = my-p.y*H
        return Math.sqrt(dx*dx+dy*dy) < p.r+12
      })
      if (found) router.push(`/planet/${found.id}`)
    }

    mainC.addEventListener('mousemove', onMove)
    mainC.addEventListener('click', onClick)
    return () => {
      cancelAnimationFrame(raf)
      mainC.removeEventListener('mousemove', onMove)
      mainC.removeEventListener('click', onClick)
    }
  }, [router])

  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Nav */}
      <nav style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 20px', borderBottom: '0.5px solid var(--border)', background: 'rgba(8,8,15,0.8)', backdropFilter: 'blur(8px)', position: 'sticky', top: 0, zIndex: 10 }}>
        <span style={{ fontSize: 11, letterSpacing: '0.12em', color: 'var(--text-tertiary)' }}>OPINIVERSE</span>
        <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          <a href="/guidelines" style={{ fontSize: 13, color: 'var(--text-tertiary)', textDecoration: 'none' }}>guidelines</a>
          <a href="/profile" style={{ width: 30, height: 30, borderRadius: '50%', background: 'var(--purple)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 500, color: '#fff', textDecoration: 'none' }}>N</a>
        </div>
      </nav>

      {/* Map */}
      <div ref={wrapRef} style={{ flex: 1, position: 'relative', background: '#08080f', minHeight: 480 }}>
        <canvas ref={bgRef} style={{ position: 'absolute', inset: 0 }} />
        <canvas ref={mainRef} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
        <div style={{ position: 'absolute', bottom: 14, left: '50%', transform: 'translateX(-50%)', fontSize: 12, color: 'rgba(255,255,255,.3)', pointerEvents: 'none', whiteSpace: 'nowrap' }}>
          {hovered ? `${hovered} — click to enter` : 'click a planet to explore'}
        </div>
        <div style={{ position: 'absolute', bottom: 14, left: 14, background: 'rgba(20,20,35,.9)', border: '0.5px solid var(--border)', borderRadius: 8, padding: '7px 12px', display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#fff' }} />
          <span style={{ fontSize: 11, color: 'rgba(255,255,255,.6)' }}>you — </span>
          <span style={{ fontSize: 11, color: 'var(--purple-light)', fontWeight: 500 }}>The Nova</span>
        </div>
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', gap: 16, padding: '10px 20px', borderTop: '0.5px solid var(--border)', background: 'rgba(8,8,15,0.9)', flexWrap: 'wrap' }}>
        {[['#7F77DD','ethics & morality'],['#1D9E75','politics & society'],['#D85A30','life philosophy'],['#378ADD','economics'],['#EF9F27','environment']].map(([color, label]) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-tertiary)' }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: color }} />
            {label}
          </div>
        ))}
      </div>
    </main>
  )
}
