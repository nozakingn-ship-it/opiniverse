'use client'
import { useParams, useRouter } from 'next/navigation'
import { PLANETS } from '@/lib/planets'

export default function PlanetPage() {
  const { id } = useParams()
  const router = useRouter()
  const planet = PLANETS.find(p => p.id === id)

  if (!planet) return (
    <main style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <p style={{ color: 'var(--text-tertiary)' }}>Planet not found.</p>
        <button onClick={() => router.push('/map')} style={{ marginTop: 16, background: 'none', border: 'none', color: 'var(--purple-light)', cursor: 'pointer', fontSize: 14 }}>← back to map</button>
      </div>
    </main>
  )

  return (
    <main style={{ minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ background: '#08080f', padding: '14px 20px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: '0.5px solid var(--border)', position: 'sticky', top: 0, zIndex: 10 }}>
        <button onClick={() => router.push('/map')} style={{ background: 'rgba(255,255,255,.07)', border: '0.5px solid var(--border-hover)', borderRadius: 6, color: 'rgba(255,255,255,.6)', fontSize: 12, padding: '5px 12px', cursor: 'pointer' }}>
          ← back
        </button>
        <div style={{ width: 32, height: 32, borderRadius: '50%', background: planet.color, flexShrink: 0 }} />
        <div>
          <div style={{ fontSize: 15, fontWeight: 500, color: '#fff' }}>{planet.name}</div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,.4)', letterSpacing: '0.06em' }}>{planet.category.toUpperCase()}</div>
        </div>
      </div>

      <div style={{ maxWidth: 640, margin: '0 auto', padding: '24px 20px' }}>
        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, marginBottom: 20 }}>
          {[
            { label: 'members', val: planet.members.toLocaleString(), sub: 'in orbit' },
            { label: 'clashes',  val: planet.clashes, sub: 'this month' },
            { label: 'stability', val: planet.stability + '%', sub: 'unchanged' },
          ].map(s => (
            <div key={s.label} style={{ background: 'var(--surface)', borderRadius: 10, padding: '12px 14px' }}>
              <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginBottom: 4 }}>{s.label}</div>
              <div style={{ fontSize: 20, fontWeight: 500 }}>{s.val}</div>
              <div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>{s.sub}</div>
            </div>
          ))}
        </div>

        {/* Desc */}
        <div style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 20, padding: '14px 16px', background: 'var(--surface)', borderRadius: 10, fontWeight: 300 }}>
          {planet.desc}
        </div>

        {/* Core creed */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 11, color: 'var(--text-tertiary)', letterSpacing: '0.1em', marginBottom: 10 }}>CORE CREED</div>
          {planet.creed.map((c, i) => (
            <div key={i} style={{ padding: '10px 14px', borderLeft: `2px solid ${planet.color}`, marginBottom: 6, fontSize: 13, color: 'var(--text-primary)', background: 'var(--surface)', lineHeight: 1.6, fontWeight: 300 }}>
              "{c}"
            </div>
          ))}
        </div>

        {/* Clash event */}
        <div style={{ border: `0.5px solid ${planet.color}`, borderRadius: 10, padding: 16, marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: planet.color }} />
            <span style={{ fontSize: 13, fontWeight: 500, color: planet.color }}>active clash event</span>
          </div>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 12, fontWeight: 300 }}>{planet.clash.desc}</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <div style={{ flex: 1, background: 'var(--surface)', borderRadius: 6, padding: '8px 10px', fontSize: 12, textAlign: 'center' }}>{planet.clash.a}</div>
            <span style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>vs</span>
            <div style={{ flex: 1, background: 'var(--surface)', borderRadius: 6, padding: '8px 10px', fontSize: 12, textAlign: 'center' }}>{planet.clash.b}</div>
          </div>
          <button style={{ width: '100%', padding: 9, background: `${planet.color}18`, border: `0.5px solid ${planet.color}`, borderRadius: 6, color: planet.color, fontSize: 13, cursor: 'pointer', fontFamily: 'DM Sans, sans-serif' }}>
            join the clash →
          </button>
        </div>

        {/* Feed */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 11, color: 'var(--text-tertiary)', letterSpacing: '0.1em', marginBottom: 12 }}>RECENT VOICES</div>
          {planet.feed.map((f, i) => (
            <div key={i} style={{ border: '0.5px solid var(--border)', borderRadius: 10, padding: '13px 15px', marginBottom: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <div style={{ width: 26, height: 26, borderRadius: '50%', background: f.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: '#fff', fontWeight: 500 }}>{f.av}</div>
                <span style={{ fontSize: 13, fontWeight: 500 }}>{f.user}</span>
                <span style={{ fontSize: 10, padding: '2px 8px', borderRadius: 10, background: 'var(--surface)', color: 'var(--text-tertiary)', marginLeft: 'auto' }}>The {f.type}</span>
              </div>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 10, fontWeight: 300 }}>{f.text}</p>
              <div style={{ display: 'flex', gap: 6 }}>
                {['agree', 'disagree', 'reply'].map(a => (
                  <button key={a} style={{ fontSize: 12, color: 'var(--text-tertiary)', background: 'var(--surface)', border: '0.5px solid var(--border)', borderRadius: 4, padding: '4px 10px', cursor: 'pointer', fontFamily: 'DM Sans, sans-serif' }}>{a}</button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: 10 }}>
          <button style={{ flex: 1, padding: 12, background: 'var(--purple)', border: 'none', borderRadius: 8, color: '#fff', fontSize: 14, cursor: 'pointer', fontFamily: 'DM Sans, sans-serif' }}>
            join this planet →
          </button>
          <button style={{ padding: '12px 16px', border: '0.5px solid var(--border-hover)', borderRadius: 8, background: 'transparent', color: 'var(--text-tertiary)', fontSize: 14, cursor: 'pointer' }}>
            ☆
          </button>
        </div>
      </div>
    </main>
  )
}
